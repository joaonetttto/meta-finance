import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { loadEnv } from "vite";

const runLive = process.env.SAVED_PROJECTION_PLAN_INTEGRATION === "1";

describe.skipIf(!runLive)("authenticated saved projection plan protection (live)", () => {
  let client: SupabaseClient<Database>;
  let userId = "";
  const prefix = `saved-projection-plan-test-${crypto.randomUUID()}`;

  beforeAll(async () => {
    const env = loadEnv("development", process.cwd(), "VITE_");
    client = createClient<Database>(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_PUBLISHABLE_KEY, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const minted = JSON.parse(readFileSync(join(homedir(), ".cache/lovable-auth/session.json"), "utf8"));
    const auth = await client.auth.setSession(minted.session);
    expect(auth.error).toBeNull();
    if (!auth.data.user) throw new Error("Authenticated session required");
    userId = auth.data.user.id;
    const profile = await client.from("profiles").select("plano").eq("id", userId).single();
    expect(profile.error).toBeNull();
    expect(profile.data?.plano).toBe("gratuito");
  });

  it("rejects a new saved projection on the free plan with 42501", async () => {
    const result = await client.from("saved_projections").insert({
      user_id: userId,
      nome: `${prefix}-free`,
      valor_desejado: 10000,
      prazo_anos: 5,
    });
    expect(result.error?.code).toBe("42501");
    expect(result.error?.message).toContain("Salvar projeções faz parte dos planos Ouro e Diamante");
  });

  it("rejects saving a projection for another user with 42501", async () => {
    const result = await client.from("saved_projections").insert({
      user_id: crypto.randomUUID(),
      nome: `${prefix}-other-user`,
      valor_desejado: 10000,
      prazo_anos: 5,
    });
    expect(result.error?.code).toBe("42501");
    expect(result.error?.message).toContain("sua própria conta");
  });

  afterAll(async () => {
    if (!userId) return;
    const cleanup = await client.from("saved_projections").delete().eq("user_id", userId).like("nome", `${prefix}%`);
    expect(cleanup.error).toBeNull();
    const remaining = await client.from("saved_projections").select("id", { count: "exact", head: true })
      .eq("user_id", userId).like("nome", `${prefix}%`);
    expect(remaining.error).toBeNull();
    expect(remaining.count).toBe(0);
  });
});

CREATE OR REPLACE FUNCTION public.enforce_saved_projection_plan_access()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  account_plan text;
BEGIN
  IF auth.role() = 'authenticated' THEN
    IF NEW.user_id IS DISTINCT FROM auth.uid() THEN
      RAISE EXCEPTION 'Você só pode salvar projeções na sua própria conta.' USING ERRCODE = '42501';
    END IF;

    SELECT plano INTO account_plan FROM public.profiles WHERE id = NEW.user_id FOR UPDATE;
    IF COALESCE(account_plan, 'gratuito') = 'gratuito' THEN
      RAISE EXCEPTION 'Salvar projeções faz parte dos planos Ouro e Diamante. O plano Gratuito não permite criar novas projeções salvas.' USING ERRCODE = '42501';
    END IF;
  END IF;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.enforce_saved_projection_plan_access() FROM PUBLIC, anon, authenticated;

CREATE TRIGGER enforce_saved_projection_plan_access
BEFORE INSERT ON public.saved_projections
FOR EACH ROW EXECUTE FUNCTION public.enforce_saved_projection_plan_access();
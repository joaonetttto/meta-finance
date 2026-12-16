# MetaFinance

O MetaFinance é uma plataforma de planejamento financeiro pessoal para organizar transações, acompanhar metas e simular a evolução do patrimônio. O produto é voltado ao planejamento e não realiza movimentações financeiras reais.

## Funcionalidades

- **Dashboard financeiro:** resumo de receitas, despesas, saldo, categorias, tendências e indicadores do mês.
- **Transações:** cadastro, edição, exclusão, busca e filtros por tipo e categoria.
- **Categorias:** reutilização de categorias já criadas e cadastro de novas categorias durante o lançamento.
- **Parcelamentos:** distribuição de uma despesa ou receita em lançamentos mensais numerados.
- **Receita recorrente:** inclusão automática do salário informado no perfil como receita mensal.
- **Metas:** acompanhamento do valor objetivo, valor acumulado, prazo e progresso.
- **Simulador de projeções:** comparação de cenários conservador, moderado e agressivo, com aportes, capital inicial, gráficos e simulações de impacto.
- **Projeções salvas:** gravação e reabertura de simulações, além da conversão de projeções em metas.
- **Perfil:** edição de idade e salário mensal.
- **Planos:** Gratuito, Ouro e Diamante, com limites de uso aplicados às metas e projeções. O checkout está **em breve**.

## Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Supabase (autenticação, banco de dados e Row Level Security)
- Vitest

## Como rodar localmente

### Pré-requisitos

- Node.js compatível com as dependências do projeto
- npm

### Instalação

```bash
npm install
```

### Variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto e informe as variáveis abaixo com os valores do seu ambiente:

```env
VITE_SUPABASE_URL=sua_url_do_projeto
VITE_SUPABASE_PUBLISHABLE_KEY=sua_chave_publica
```

Não versione chaves privadas nem credenciais. A chave usada pelo navegador deve ser exclusivamente a chave pública do projeto.

### Desenvolvimento

```bash
npm run dev
```

### Testes

```bash
npm test
```

### Build de produção

```bash
npm run build
```

## Estrutura de pastas

```text
src/
  components/       Componentes de interface e componentes por funcionalidade
  contexts/         Sessão, perfil e estado financeiro compartilhado
  hooks/            Hooks reutilizáveis
  integrations/     Cliente e tipos gerados da integração com o banco
  lib/              Regras de acesso, datas, projeções e utilitários
  pages/            Telas da aplicação
  test/             Testes unitários e de integração
drizzle/
  migrations/       Migrações versionadas do banco de dados
public/             Arquivos públicos estáticos
```

## Segurança e planos

As tabelas usam Row Level Security para isolar os dados de cada usuário. O plano não pode ser alterado diretamente pelo navegador: mudanças de plano ficam restritas a fluxos privilegiados no servidor, e o checkout ainda não está integrado.

Os limites também são aplicados no banco de dados. O plano Gratuito permite até três metas e não permite criar projeções salvas; Ouro e Diamante permitem metas e projeções sem esses limites. As verificações feitas na interface melhoram a experiência, mas não substituem as travas do banco.

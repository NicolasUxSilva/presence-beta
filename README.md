# PRESENCE — Beta

Plataforma de prática de comunicação e presença profissional: jornada de 30 dias, 6 pilares com aulas e exercícios, e feedback estruturado de IA com comparação entre tentativas.

## O que tem nesta versão

- **Conta:** cadastro com e-mail e senha, confirmação por e-mail, login, recuperação de senha e rotas protegidas.
- **Onboarding:** cargo, área, objetivo e uma situação real que está por vir. O coach usa essas informações para personalizar o feedback.
- **Jornada de 30 dias:** um desafio por dia, sequência de dias seguidos e progresso salvo.
- **6 pilares:** 12 aulas e 24 exercícios (`lib/content.ts`).
- **AI Coach:** feedback estruturado com critérios em níveis (sem notas), ponto forte, ajuste, dica e versão revisada. Em "Tentar novamente", o coach compara a resposta com a tentativa anterior.
- **Histórico:** todas as práticas e a avaliação "este feedback foi útil?".
- **Segurança:** o texto do exercício vem do servidor. Há limite diário de feedbacks por usuário, RLS em todas as tabelas e headers de segurança.
- **LGPD:** aceite de termos no cadastro, política de privacidade, termos de uso, exportação dos dados e exclusão da conta.
- **/admin:** métricas do beta (ativação, ativos, repetição, utilidade do feedback e retenção), restritas aos e-mails em `ADMIN_EMAILS`.

## Deploy no Vercel (passo a passo)

### 1. Supabase
1. Crie um projeto em https://supabase.com, de preferência na região São Paulo.
2. Abra o **SQL Editor** e rode, nesta ordem:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_beta_ready.sql`
3. Em **Project Settings → API**, copie a Project URL, a `anon` key e a `service_role` key.

### 2. Vercel
1. Importe o repositório em https://vercel.com/new. O framework (Next.js) é detectado sozinho.
2. Em **Environment Variables**, cadastre as variáveis de `.env.example`. As obrigatórias são:
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY`
   - `OPENAI_API_KEY` (e `OPENAI_MODEL`, que por padrão é `gpt-4.1-mini`)
   - `ADMIN_EMAILS` (o seu e-mail) e `NEXT_PUBLIC_CONTACT_EMAIL`
3. Clique em **Deploy**.

> Se faltar alguma variável, o app não quebra: ele mostra a página `/configuracao` com a lista do que falta. Depois de adicionar variáveis, faça um **Redeploy**.

### 3. Ligar o Supabase ao domínio do Vercel (obrigatório para os e-mails)
Em **Supabase → Authentication → URL Configuration**:
- **Site URL:** `https://SEU-PROJETO.vercel.app` (ou o seu domínio próprio)
- **Redirect URLs:** adicione
  - `https://SEU-PROJETO.vercel.app/**`
  - `https://*-SEU-USUARIO.vercel.app/**` (deploys de preview, opcional)
  - `http://localhost:3000/**` (desenvolvimento)

### 4. E-mails de confirmação
O e-mail padrão do Supabase envia **poucas mensagens por hora**, o que não basta para um beta. Escolha uma opção:
- **Recomendado:** configure um SMTP próprio em **Authentication → SMTP Settings**. O Resend, por exemplo, tem plano gratuito.
- **Mais simples:** desative **Confirm email** em **Authentication → Providers → Email**. Os testadores entram direto após o cadastro.

Opcional: para que o link de confirmação funcione mesmo quando aberto em outro navegador ou celular, troque o link do template **Confirm signup** por
`{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=email&next=/onboarding`
e o do template **Reset password** por
`{{ .SiteURL }}/auth/callback?token_hash={{ .TokenHash }}&type=recovery`.

### 5. Custos e limites
- Na OpenAI, defina um **limite mensal de gastos** em Settings → Limits.
- `COACH_DAILY_LIMIT` controla quantos feedbacks cada pessoa pode pedir a cada 24 horas. O padrão é 15.

## Rodar localmente

```bash
npm install
cp .env.example .env.local   # preencha as variáveis
npm run dev
```

Sem chave da OpenAI, use `COACH_MOCK=true` para receber um feedback simulado.

## Estrutura

| Caminho | O que é |
|---|---|
| `lib/content.ts` | Pilares, aulas, exercícios e jornada de 30 dias. Edite aqui o conteúdo. |
| `lib/coach.ts` | Prompt e chamada da IA (saída estruturada) |
| `app/api/coach/route.ts` | API do coach: autenticação, cota, chamada da IA e gravação |
| `app/(app)/*` | Áreas logadas: início, pilares, prática, histórico, conta, admin |
| `app/(auth)/*` | Login, cadastro e senha |
| `supabase/migrations/*` | Esquema do banco, RLS e funções |

## Antes de abrir ao público (fora do beta fechado)
- Revisar a política de privacidade e os termos com um advogado e incluir os dados do controlador (razão social/CNPJ).
- Monitoramento de erros (por exemplo, Sentry) e analytics de produto.
- Proteção contra bots no cadastro (CAPTCHA do Supabase).
- Plano pago e cobrança.

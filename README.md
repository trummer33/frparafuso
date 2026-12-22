# FR Parafusos — Site comercial

Site profissional para a **FR Parafusos** (Ivinhema — MS): catálogo de
parafusos, fixadores e ferramentas com busca inteligente e solicitações de
orçamento direto pelo WhatsApp.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS 4**
- **Supabase** — banco de dados (PostgreSQL), armazenamento de imagens e RLS
- Autenticação do painel via senha (cookie httpOnly assinado, `ADMIN_PASSWORD`)

## Como rodar

```bash
npm install
npm run dev
```

O site abre em `http://localhost:3000`. Sem Supabase configurado ele funciona
com catálogo vazio (nada é inventado); o painel avisa que o banco falta.

## Configuração do Supabase (obrigatório para produção)

1. Crie um projeto em [supabase.com](https://supabase.com).
2. Abra o **SQL Editor** e execute o conteúdo de [`supabase/schema.sql`](supabase/schema.sql).
   Isso cria as tabelas (`products`, `categories`, `quotes`, `store_settings`),
   o bucket de imagens `product-images` e as políticas de segurança (RLS).
3. Copie `env.example` para `.env.local` e preencha:

```env
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_publishable_key   # Settings > API
SUPABASE_SECRET_KEY=sua_secret_key                  # SOMENTE no servidor
ADMIN_PASSWORD=uma-senha-forte
NEXT_PUBLIC_WHATSAPP=5567999999999                  # opcional; o número cadastrado no painel tem prioridade
```

## Painel administrativo

- Acesse `/admin` e entre com a senha do `ADMIN_PASSWORD`.
- **Orçamentos**: veja as solicitações recebidas, filtre por status e atualize
  (novo → em atendimento → orçamento enviado → concluído/cancelado).
- **Produtos**: cadastre, edite, exclua, envie fotografias (upload para o
  bucket do Supabase) e marque produtos para destaque na página inicial.
  Preço vazio = "Consulte o preço" no site.
- **Categorias**: gerencie as categorias do catálogo (nome, descrição, ordem).
- **Configurações**: dados reais da loja — WhatsApp, telefone, endereço,
  horário, mapa do Google (URL de incorporação) e redes sociais.

### Segurança

- Todas as páginas e ações do painel verificam a sessão no servidor.
- A `SUPABASE_SECRET_KEY` nunca vai para o navegador (apenas `NEXT_PUBLIC_*`).
- RLS no banco: o papel público só lê catálogo e configurações ativas;
  escrita somente pela chave de servidor.

## Estrutura

```
src/
  app/
    page.tsx              # Página inicial
    produtos/             # Catálogo + busca/filtros + página do produto
    orcamento/            # Solicitação de orçamento (multi-produto → WhatsApp)
    contato/              # Contato, mapa e botão de rota
    admin/                # Painel (login, orçamentos, produtos, categorias, config)
    api/quotes/           # Registro de solicitações no banco
  components/             # Header, footer, cards, busca, formulário de orçamento
  lib/                    # Supabase, autenticação, tipos, camada de dados
supabase/schema.sql       # Schema completo do banco
```

## Funcionalidades testadas

- Build de produção sem erros (`npm run build`).
- Login do painel: senha errada é rejeitada; senha correta abre o painel.
- Formulário de orçamento: validação de nome/telefone/quantidade funciona;
  a mensagem é montada no formato combinado e aberta no WhatsApp para o
  cliente confirmar o envio (nada é enviado automaticamente).
- Busca do catálogo cobre nome, categoria, código, marca, medidas e
  especificações, com filtro por categoria e ordenação.
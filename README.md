# FR Parafusos — Catálogo de demonstração

Vitrine de demonstração para a **FR Parafusos** (Ivinhema — MS): catálogo de
parafusos, fixadores e ferramentas com busca, lista de pedido e envio direto
pelo WhatsApp. Página única, estática, sem banco de dados.

## Stack

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS 4**

## Como rodar

```bash
npm install
npm run dev
```

O site abre em `http://localhost:3000`.

## Como editar o catálogo

Os produtos ficam em `src/lib/demo-data.ts` — são dados de exemplo (sem
preços, exibem "Consulte o preço"). Para editar:

- **Produtos**: edite o array `DEMO_COLLECTIONS` (coleções e itens).
- **WhatsApp da loja**: constante `DEMO_WHATSAPP` no mesmo arquivo
  (atualmente (67) 99814-6621).

## Estrutura

```
src/
  app/page.tsx                    # Página principal (vitrine)
  components/demo/DemoShowcase.tsx  # Catálogo, busca, pedido e WhatsApp
  lib/demo-data.ts                # Dados do catálogo de demonstração
```

## Funcionalidades

- Catálogo com 19 produtos fictícios em 6 coleções (parafusos, porcas,
  arruelas, buchas, ferramentas, acessórios).
- Busca por nome, descrição e tags; filtro por coleção; ordenação.
- Lista de pedido ("Meu pedido") com quantidades e modal de detalhes.
- Envio do pedido formatado pelo WhatsApp da loja (o cliente confirma o
  envio no WhatsApp).
- Endereço e telefone reais da loja na seção de localização.
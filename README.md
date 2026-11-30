# Desafio Cabelo Forte em 14 Dias: página de vendas

Site estático (HTML, CSS e JS puros), pronto para a Vercel. Não precisa de build.

## Publicar na Vercel
1. Em vercel.com, clique em **Add New → Project** e importe este repositório.
2. Framework Preset: **Other**. Deixe Build Command e Output Directory vazios.
3. Clique em **Deploy**. Cada push na branch `main` publica de novo sozinho.

## Pendências antes de anunciar
- **Checkout:** o link do checkout (Wiapy) fica em `CHECKOUT_URL`, no começo do `site.js`. Todos os botões de compra usam esse link e repassam as UTMs do anúncio.
- **Meta Pixel:** no `<head>` do `index.html`, troque `SEU_PIXEL_ID` (2 lugares) e tire os comentários `<!--` e `-->` do bloco.

# Visual Marketing & Gráfica — Landing page

Site estático (HTML + CSS + JS, sem build) da Visual Marketing & Gráfica, em Penha – SC.
Bibliotecas via CDN: GSAP 3.13 + ScrollTrigger e Lenis 1.3.

## Visualizar

Dê dois cliques em `index.html`, ou rode o comando abaixo e acesse `http://localhost:5540`.

```bash
python -m http.server 5540
```

Para ver com animações num PC que está com "efeitos de animação" desligados, use `index.html?animacoes=on`.

## Editar

Os dados ficam em `assets/js/config.js`: contato, endereço, horários, nota, categorias de serviço, trabalhos, etapas, avaliação e FAQ.
O status "Aberto agora / Intervalo / Fechado" usa os horários, considera o intervalo de almoço e roda no fuso de Brasília.

## Fontes (conferidas em 27/11/2026)

- **Instagram @visual.mkt.penha:** slogan, 28 anos, linhas Comercial, Veículos e Decor, e as fotos dos trabalhos.
- **Linktree:** WhatsApp de orçamentos (47) 99277-6091, Facebook, link "Como chegar" (g.page/visualpenha) e logo.
- **Google (texto enviado):** endereço Av. Nereu Ramos, 345, horários, nota 4,9 com 239 avaliações e lista de serviços.

## Antes de publicar

1. Troque `https://SEU-DOMINIO.com.br` em `index.html` (og:image, canonical e og:url), `robots.txt` e `sitemap.xml`. O WhatsApp só mostra a imagem de compartilhamento com o domínio real.
2. O site antigo, visualmarketing.com.br, hoje redireciona para o Instagram. Esse domínio pode ser apontado para este site.
3. O Linktree ainda diz "26 anos". O site usa "28 anos", como na bio do Instagram e no Google.
4. Atualize a nota do Google em `rating` de tempos em tempos.

Envie tudo para a hospedagem, exceto `_originais/` e `.claude/`.

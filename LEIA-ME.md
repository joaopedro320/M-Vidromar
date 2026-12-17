# LP Vidromar · padrão QH4 (Variante A)

Cliente: **Vidromar Ltda** · CNPJ 45.900.342/0001-04 · Pastos Bons (MA)
Produto: Low Ticket Stones · slug IVO: `lp-vidromar`

## Estrutura

```
index.html            página principal
obrigado.html         página após o envio do formulário (evento pagina_obrigado, noindex)
404.html              página de erro na mesma identidade
site.webmanifest      manifest + ícones
favicon.ico
assets/css/style.css  todo o visual (paleta e motivo documentados no topo)
assets/js/main.js     menu, entrada do hero, revelação, abas, galeria/lightbox, formulário → WhatsApp
assets/js/tracking.js dataLayer: whatsapp_click (com origem), form_start, generate_lead; fbq/gtag se existirem
assets/img/           logo, ícones, og-image.jpg (1200x630)
ferramentas/          baixar-imagens.py + imagens.json (para hospedar as fotos localmente)
```

## Como publicar

1. Subir a pasta inteira (Vercel ou Hostinger). Não precisa de build.
2. Trocar `DOMINIO-A-DEFINIR` (canonical, og:url, og:image, JSON-LD) pelo domínio final.
3. Colar GTM nos `[QH4 SLOT 1]` e `[QH4 SLOT 5]` do `index.html` e do `obrigado.html`.
4. (Recomendado) Rodar `python3 ferramentas/baixar-imagens.py` antes de subir: baixa as fotos em WebP
   para `assets/img/` e troca os links do CDN do Pexels pelos arquivos locais. Sem rodar, as fotos
   carregam direto do CDN do Pexels e também funcionam.

## Fotos (banco de imagens Pexels, licença gratuita, uso comercial liberado)

Seleção pensada para conversar entre si: luz natural, fundo claro, tons frios e neutros
(branco, cinza, preto do granito, vidro), quase tudo do mesmo fotógrafo (Curtis Adams). Combina com o azul e o marinho do logo.
**Não consegui ver as fotos daqui, só as descrições do banco. Abra os links e confira antes de publicar.**

| Onde | ID | Link |
|---|---|---|
| Hero (grande): banheiro com box de vidro | 12119393 | https://www.pexels.com/photo/12119393/ |
| Hero (pequena): cozinha com granito preto | 10827398 | https://www.pexels.com/photo/10827398/ |
| Aba Banheiro | 19227243 | https://www.pexels.com/photo/19227243/ |
| Aba Cozinha | 10827305 | https://www.pexels.com/photo/10827305/ |
| Aba Portas e janelas | 13600834 | https://www.pexels.com/photo/13600834/ |
| Aba Fachada e área externa | 35877931 | https://www.pexels.com/photo/35877931/ |
| Galeria 1 a 6 | 16501284, 36777980, 7027976, 16501294, 8142977, 39383731 | https://www.pexels.com/photo/ID/ |
| Material Vidro | 34574604 | https://www.pexels.com/photo/34574604/ |
| Material Granito (textura) | 12106844 | https://www.pexels.com/photo/12106844/ |
| Material Mármore (textura) | 4705819 | https://www.pexels.com/photo/4705819/ |
| Material Alumínio | 18559636 | https://www.pexels.com/photo/18559636/ |
| Bloco "Casa nova" | 13573495 | https://www.pexels.com/photo/13573495/ |

Para trocar uma foto: troque o ID direto no `index.html` (ele aparece duas vezes em cada URL do Pexels) e em `ferramentas/imagens.json`.
A galeria está como "Ambientes" e avisa que as imagens são ilustrativas. As obras reais ficam no link do Instagram.
Quando chegarem fotos reais de obra, elas entram na galeria no lugar das ilustrativas.

## Decisões tomadas

- **WhatsApp de todos os CTAs: Raylane, (99) 98470-7269.** O briefing diz que o atendimento é com a secretária.
  O número da bio do Instagram é (99) 98531-5455. Se for para usar esse, trocar `5599984707269` em `index.html`,
  `obrigado.html`, `404.html` e `assets/js/main.js`.
- Cidade e endereço vieram do CNPJ (Pastos Bons/MA, CEP 65870-000) e dos posts do Instagram (Av. Domingos Sertão, próximo à rodoviária).
- Números usados (todos do briefing ou do Instagram): 12 anos em vidro, mais de 3 anos em pedra, 8 pessoas na equipe,
  raio de 120 km, 8 a 9 cidades, parcelamento em até 5x com desconto à vista, orçamento sem compromisso.
- Nenhum prazo, garantia ou depoimento foi inventado.
- Logo recortado do avatar do Instagram (baixa resolução). **Pedir o logo em PNG/SVG** e substituir `assets/img/logo-vidromar.png` e os ícones.

## Falta confirmar com o cliente

- [ ] Horário de atendimento (aparece `[CONFIRMAR]` no bloco de contato e no rodapé)
- [ ] Número do endereço e ponto no Google Maps (o mapa usa a busca "Av. Domingos Sertão, Pastos Bons")
- [ ] Qual WhatsApp usar (Raylane ou o da loja)
- [ ] Parcelamento: é sem juros? (o post diz "em até 5x". A LP não fala em juros)
- [ ] A medição tem custo? (a LP diz que a medição é feita na obra, sem falar de valor)
- [ ] Nomes das 8 a 9 cidades atendidas (dá para virar uma faixa de cidades e páginas por cidade no Ads)
- [ ] Perguntas reais do WhatsApp para ajustar o FAQ. **Se mudar o FAQ, mudar o JSON-LD FAQPage junto.**
- [ ] Logo em alta, GTM ID, Pixel, domínio
- [ ] Fotos reais de obras para a galeria

## Checklist padrão QH4

- [x] Paleta e motivo do logo documentados no topo do CSS (lâminas inclinadas do "V")
- [x] Slots QH4 1 a 8; GTM no topo do head e noscript após o body
- [x] Title/description locais, OG, canonical, theme-color, JSON-LD empresa (com taxID) + FAQPage idêntico ao FAQ
- [x] Todo CTA abre o WhatsApp com texto pronto e `data-wa` de origem (20 links)
- [x] Formulário travado até validar, máscara de telefone, UTMs/gclid/fbclid ocultos, honeypot, envio pelo WhatsApp → obrigado.html
- [x] WhatsApp flutuante com pulso; galeria com lightbox (setas, ESC, swipe)
- [x] Script IVO `data-lp="lp-vidromar"`; crédito "Desenvolvido por QH4 Growth"
- [x] Imagens com width/height, lazy (menos o hero), srcset 640/1200/1800; hero com preload
- [x] Funciona sem JS; prefers-reduced-motion; skip link; foco visível; abas com teclado
- [x] Testado em 375px e 1440px, sem rolagem lateral

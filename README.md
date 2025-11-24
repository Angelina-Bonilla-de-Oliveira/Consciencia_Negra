# Consciência Negra — Site Educacional (estático)

**Descrição curta:** Site estático com 3 páginas sobre a temática da Consciência Negra (História / Personalidades / Desafios & Ações). Projetado para ser acessível, responsivo e com interações suaves.

## Links (preencher após publicar)
- **Site publicado (GitHub Pages):** https://seu-usuario.github.io/nome-do-repo/
- **Repositório:** https://github.com/seu-usuario/nome-do-repo

## Conteúdo das páginas
- **index.html** — História e contexto (Zumbi dos Palmares, Lei 10.639/03, datas relevantes).
- **personalidades.html** — Mini-biografias ilustrativas por área (arte, ciência, política, esporte).
- **acoes.html** — Desafios, políticas públicas, organizações e chamadas à ação.

## Tecnologias utilizadas
- HTML5 semântico (header, nav, main, section, article, footer)
- CSS3 (variables, transitions, @keyframes)
- JavaScript (pequeno script para toggle de tema e filtro simples)
- Imagens: SVGs vetoriais otimizadas (arquivos locais)

## Estrutura de pastas
```
/ (raiz)
  index.html
  personalidades.html
  acoes.html
  assets/
    css/styles.css
    js/main.js
    images/*.svg
  README.md
  LICENSE
  sitemap.xml
  robots.txt
```

## Acessibilidade (o que foi aplicado)
- Landmarks semânticos: header, nav, main, section, article, footer.
- Foco visível e gerenciamento de tabindex para cartões.
- Contraste alto (fundo escuro e elementos em vermelho/clareados).
- `aria-label` onde necessário (menu, input de filtro).
- `alt` descritivo em todas as imagens.

## Performance (otimizações feitas)
- Imagens em SVG (leves) e `loading="lazy"` para imagens abaixo da dobra.
- CSS e JS separados e enxutos.
- Evitar fontes externas para simplicidade; usar sistema de fontes de fallback.

## Como rodar localmente
1. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/nome-do-repo.git
cd nome-do-repo
```
2. Abra `index.html` no navegador ou use um servidor local simples:
```bash
# Python 3
python -m http.server 8000
# então abra http://localhost:8000
```

## Créditos e Licenças
- Imagens: SVGs criadas para este projeto (domínio público dentro do repositório).
- Licença do projeto: MIT (arquivo LICENSE incluído).
- Se adicionar imagens externas, use apenas fontes com licença livre (Unsplash, Pexels, Wikimedia Commons) e credite no README.

## Referências (sugestões)
- Consultar fontes confiáveis sobre Consciência Negra: artigos acadêmicos, publicações de universidades e páginas governamentais.
- Exemplos: IBGE, MEC, livros de história afro-brasileira.

## Bônus implementado
- Componente de filtro em `personalidades.html`
- Animações suaves com `@keyframes`
- Sitemap e robots.txt incluídos

## Checklist de entrega
- [x] 3 páginas com conteúdo, imagens com alt, e efeitos.
- [x] Navegação funcional entre as 3 páginas.
- [x] Responsivo para mobile (≤480px).
- [x] A11y básica: landmarks, foco visível, contraste, aria-* quando necessário.
- [x] Imagens otimizadas e loading="lazy".
- [x] Pronto para publicar no GitHub Pages.


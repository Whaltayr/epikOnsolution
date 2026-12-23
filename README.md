# Epik Solutions

Website bilingue, construído a partir das referências fornecidas para Início, Sobre nós, Serviços, Portefólio e Contacto. Inclui uma página informativa de privacidade. O código usa Vite, JavaScript modular, CSS, GSAP/ScrollTrigger, SplitType, Flip, Lenis e ícones Lucide. O fundo WebGL da homepage carrega React apenas nessa página. Não necessita de base de dados nem servidor de aplicação.

## Instalar e executar

Recomendado: Node.js 22 ou 24 e npm. As versões exatas das dependências estão em `package-lock.json`.

```bash
npm ci
npm run dev
```

Abre o endereço indicado pelo Vite. Não abras os HTML com `file://`: os módulos e os caminhos absolutos precisam de um servidor HTTP.

```bash
npm run build
npm run check
npm run preview
```

`build` gera os HTML traduzidos e os ficheiros otimizados em `dist/`. `check` verifica traduções, páginas, links, âncoras, IDs e imagens. `preview` serve a versão compilada. As alterações aos dados, traduções e componentes são refletidas automaticamente durante `dev`.

## Estrutura

```text
epik-solutions/
  src/
    data/site.js              Contactos, domínio, links, imagens e projetos
    i18n/en.js                Todos os textos em inglês
    i18n/pt.js                Todos os textos em português
    components/
      layout.js              Cabeçalho, navegação e rodapé
      ui.js                  Botões, cartões, ilustrações e secções comuns
    pages/
      home.js
      about.js
      services.js
      portfolio.js
      contact.js
      privacy.js
    animations/index.js      GSAP, ScrollTrigger e opções de movimento
    animations/smooth-scroll.js Lenis e ligação ao ScrollTrigger
    animations/hero-topography.js Carregamento do fundo interativo da homepage
    animations/topography-fallback.js Versão 2D para dispositivos sem WebGL
    components/Topography.jsx Fundo WebGL fornecido pelo utilizador
    components/Topography.css Estilos do canvas WebGL
    styles/
      tokens.css             Cores, fontes, espaçamento e durações CSS
      main.css               Layouts, componentes e breakpoints
    render.js                Composição das páginas
    main.js                  Interações e formulário
    entry.js                 Preferência de idioma na raiz
  public/
    assets/images/           Imagens locais substituíveis
    favicon.svg
    robots.txt               Gerado a partir do domínio
    sitemap.xml              Gerado a partir das rotas
  scripts/
    generate-pages.mjs       Pré-renderização de todas as páginas
    check.mjs                Verificação da estrutura e ligações
  en/                        HTML em inglês gerado
  pt/                        HTML em português gerado
  index.html                 Entrada que seleciona o idioma
  404.html                   Página de erro
  vite.config.js
  package.json
  package-lock.json
  THIRD_PARTY_NOTICES.md      Atribuição do componente Topography
  dist/                      Resultado do build
```

Os HTML em `en/`, `pt/`, `index.html` e `404.html` são gerados. Edita os módulos em `src/`, pois um novo build substitui esses HTML.

## O que alterar e onde

| Alteração                                                  | Ficheiro                                 |
| ---------------------------------------------------------- | ---------------------------------------- |
| Email, telefone, agenda, endpoint e redes sociais          | `src/data/site.js`                       |
| Domínio utilizado nas URLs canónicas, Open Graph e sitemap | `src/data/site.js`, propriedade `origin` |
| Textos, títulos SEO, botões, formulário e respostas        | `src/i18n/en.js` e `src/i18n/pt.js`      |
| Projetos, categorias, URLs e caminhos das imagens          | `src/data/projects.js`                   |
| Números de clientes, projetos e equipa                    | `src/data/site.js`, propriedade `stats`   |
| Nome, descrição e serviços de cada projeto                 | `portfolio.projects` nas traduções       |
| Cores, largura máxima, espaços e fontes                    | `src/styles/tokens.css`                  |
| Disposição específica de uma página                        | `src/pages/` e `src/styles/main.css`     |
| Duração, easing e intensidade do parallax                  | `src/animations/index.js`                |
| Cores e movimento do fundo da homepage                     | `src/animations/hero-topography.js` e `src/animations/topography-fallback.js` |

Os conteúdos são objetos JavaScript para permitir listas e blocos estruturados. Os poucos `<br>` nos títulos definem quebras artísticas da referência e podem ser removidos. Não introduzas conteúdo de utilizadores nestes templates sem o escapar.

## Idiomas e SEO

As URLs são estáveis: `/en/`, `/pt/`, `/en/about/`, `/pt/about/`, etc. As mesmas rotas mantêm-se nos dois idiomas para simplificar a manutenção. Cada página tem HTML pré-renderizado, título e descrição traduzidos, `lang`, canonical, alternativas `hreflang` e Open Graph.

O seletor mantém a página, os parâmetros do pedido e a âncora. A preferência é guardada em `localStorage` quando disponível. Ao visitar a raiz `/`, o site usa a preferência guardada, depois a preferência portuguesa do navegador e, por fim, o idioma predefinido. Os links explícitos `/en/` e `/pt/` têm sempre prioridade. Se JavaScript estiver desligado, a raiz mostra as duas opções e o conteúdo das páginas continua acessível.

O botão junto ao seletor de idioma alterna entre o tema escuro e o claro. A escolha fica em `localStorage` com a chave `epik-theme` e é aplicada antes de carregar o CSS para evitar flashes ao abrir outra página. As cores dos dois temas estão em `src/styles/tokens.css`; os ajustes de componentes e a transição estão no fim de `src/styles/main.css`. Os heroes e cartões com fotografia mantêm uma camada escura para preservar a legibilidade. A troca usa View Transitions quando disponível e reduz o movimento conforme a preferência do sistema.

A identidade de cor usa azul-marinho `#0A192F` no fundo, azul `#0E2240` nos cartões, laranja `#F1903F` nas ações, `#F8B878` no hover, bege `#E8D9C0` e texto claro `#F7F1E6`. Os títulos usam Sora; o texto corrido continua em Inter. A palavra EPIK no hero mantém o ciclo das sete fontes da equipa. No tema claro, o texto de destaque usa um laranja mais escuro para conservar o contraste, enquanto os botões mantêm o laranja da marca.

## Imagens

A imagem principal é uma fotografia ilustrativa, não representa um projeto ou a equipa da EPIK. A imagem social ainda é um placeholder da referência fornecida. Substitui-a antes do lançamento público.

- Hero: o componente Topography fornecido para esta página anima linhas em WebGL2. Quando o WebGL não termina o primeiro desenho, uma versão 2D mostra linhas animadas com as cores da EPIK. `public/assets/images/home-hero-installation.webp`, 2200 × 1800, fica visível até a animação estar pronta e permanece como alternativa para movimento reduzido. A fotografia da instalação de luz azul é de [Martin no Unsplash](https://unsplash.com/photos/people-watching-blue-laser-light-installation-_GZqrVAFpAY), sob licença Unsplash. A arte anterior continua disponível em `hero-placeholder.webp`.
- Open Graph: `public/assets/images/social-placeholder.webp`, 1200 × 630.
- Projetos: as 18 capturas reais dos heroes ficam em `public/assets/images/projects/`, em WebP. A grelha usa a proporção das capturas (1338:929); o lightbox mantém a imagem completa. Edita `projects[].image` em `src/data/projects.js`. Podes adicionar `images`, `objectives` e `services` ao objeto do projeto para o lightbox mostrar mais conteúdo.
- Arte experimental: `public/assets/images/art/` contém imagens WebP e uma textura pequena de grão. Os caminhos centrais estão em `site.images.art`. `serviceWeb`, `serviceMarketing` e `serviceTechnology` são fundos dos cartões e miniaturas do hero de Serviços; `servicesHero` é o fundo com parallax desse hero; `connections` é o fundo com parallax da secção de países. As faixas finais usam `sculpture` sem parallax. As imagens geradas são exemplos substituíveis, enquanto as capturas do portfólio representam os projetos reais.
- Fotografias dos três cartões de crescimento: `public/assets/images/growth/`. Estão guardadas localmente como WebP para evitar dependência de pedidos externos. [Descoberta local, Henry Perks](https://unsplash.com/photos/person-holding-black-smartphone-BJXAxQ1L7dI), [desenho de website, Amper](https://unsplash.com/photos/a-laptop-computer-sitting-on-top-of-a-table-FvpVY7TpwNY) e [atendimento, Vagaro](https://unsplash.com/photos/a-man-wearing-a-headset-sitting-in-front-of-a-computer-5skDrjF5EMw), imagens gratuitas sob a licença Unsplash. Para as substituir, atualize `growthSearch`, `growthWebsite` e `growthFollowup` em `src/data/site.js`.
- Fotografias de Serviços: `public/assets/images/services/`. O hero mostra [um profissional a trabalhar num ecrã, Mahmudul Hasan](https://unsplash.com/photos/man-working-on-a-computer-at-a-desk-_ITadYbx6Ls). Os cartões usam [interface visual, Dharmik Moradiya](https://unsplash.com/photos/laptop-screen-displays-four-button-style-options-I_8_KJBWAV4), [análise de marketing, Stephen Dawson](https://unsplash.com/photos/turned-on-monitoring-screen-qwtCeJ5cLYs) e [desenvolvimento, Nat](https://unsplash.com/photos/laptop-with-code-on-dark-desk-3JTi3cg1s0Y). A primeira imagem da secção de processo é [um esboço, Kelly Sikkema](https://unsplash.com/photos/a-person-writing-on-a-piece-of-paper-UNrva7h5jkY); as demais reutilizam as imagens dos cartões. Todas foram obtidas nas respetivas páginas com indicação de licença Unsplash. Os caminhos estão em `site.images.art` e podem ser substituídos sem alterar a estrutura.
- Fotografias da página About: `public/assets/images/about/`. O hero usa [planeamento de projeto, airfocus](https://unsplash.com/photos/people-collaborating-on-project-plan-v89zhr0iBFY) e a secção de abordagem usa [colaboração no escritório, Vitaly Gariev](https://unsplash.com/photos/two-colleagues-collaborating-on-a-laptop-in-office-4edOy1dya1c), identificada como fotografia ilustrativa. A galeria de locais mostra [dunas da Namíbia, JP Desvigne](https://unsplash.com/photos/aerial-view-photography-of-desert-cYfnzLLmDlI), [Luanda, Shawn Clark](https://unsplash.com/photos/a-cityscape-is-under-a-cloudy-blue-sky-P84xh3q3ccE) e [Lisboa, Felicia Varzari](https://unsplash.com/photos/yellow-tram-on-a-street-in-lisbon-portugal-jF_7Fr2izAQ). Estas imagens são locais ilustrados e não fotografias da equipa ou dos escritórios da Epik. Os caminhos podem ser substituídos em `site.images.art`.

O hero de About usa uma composição editorial própria em `src/pages/about.js`, com o título em primeiro plano e a fotografia num painel lateral. O CSS está no fim de `src/styles/main.css`. A fotografia é apenas ilustrativa e a legenda indica isso; substitui `aboutHero` em `src/data/site.js` quando houver uma imagem aprovada da equipa ou do trabalho da EPIK. A inspiração de grelha, tipografia e montagem fotográfica veio da [página About do estúdio Obys](https://obys.agency/about), sem copiar os seus elementos.

O lightbox ocupa todo o ecrã. O nome, a descrição e os serviços ficam sobre a parte inferior da imagem, com o botão de fechar isolado no canto superior. Um pequeno gesto de scroll troca logo de projeto, tal como um gesto vertical no ecrã tátil; as setas e os botões da vista também permitem a navegação. A linha inferior indica a posição na galeria. A máscara SVG em grelha aparece durante a transição. O movimento e o parallax param com `prefers-reduced-motion: reduce`. A navegação interna usa View Transitions CSS quando o navegador suporta a API. Lenis suaviza apenas a roda do rato com uma interpolação curta e conserva a distância de scroll; no toque, a rolagem é nativa. O menu e o lightbox suspendem o Lenis enquanto estão abertos. A preferência por movimento reduzido é respeitada.

O hero é decorativo, com `alt=""`, `fetchpriority="high"` e preload da fotografia alternativa. A animação inicia apenas na homepage, pausa fora do ecrã e é removida ao sair da página. As imagens opcionais dos projetos têm descrição traduzida, dimensões reservadas e lazy loading. Os ícones são importados da biblioteca Lucide. Não há caminhos SVG escritos nos componentes de interface.

## Formulário de contacto

Os contactos estão vazios de propósito, conforme acordado. Não há um endereço inventado nem mensagens de envio falsas. O formulário possui três modos, selecionados automaticamente por `site.contact`:

1. **Sem email e sem endpoint:** valida os dados e descarrega um ficheiro `.txt`. Não envia dados à Epik.
2. **Com email e sem endpoint:** abre um rascunho no programa de email do visitante. O visitante envia-o manualmente. Disponibiliza também uma cópia descarregável.
3. **Com endpoint:** faz um POST JSON para esse endereço e apresenta o resultado HTTP. Em caso de falha, mantém os dados e permite guardar uma cópia.

```js
contact: {
  email: '',        // Preencher com o email real
  phone: '',        // Número internacional, se aplicável
  bookingUrl: '',   // Página de marcação, se existir
  formEndpoint: ''  // Endpoint HTTPS de um serviço ou backend real
}
```

Contrato do endpoint:

```json
{
  "name": "Nome do visitante",
  "email": "visitante@example.com",
  "company": "Empresa, opcional",
  "intent": "project",
  "message": "Descrição do pedido",
  "consent": "on",
  "website": "",
  "language": "pt"
}
```

`intent` aceita `project`, `audit` ou `consultation`. O campo `website` é um honeypot. O serviço deve aceitar `Content-Type: application/json`, permitir a origem do website através de CORS quando necessário e responder com 2xx apenas após aceitar o pedido. O cliente tem timeout de 15 segundos. O backend deve validar os dados e limitar abuso; o honeypot e a validação do navegador não substituem esses controlos. Não coloques chaves secretas em `site.js`, pois o código é público no navegador.

Antes de ativar envio direto, atualiza os textos de privacidade para refletir o serviço, os contactos e as práticas reais. O texto incluído descreve o modo local atual e não substitui uma política aprovada para a operação final.

## Portefólio

O portefólio contém 18 websites públicos fornecidos pelo responsável da EPIK, com capturas dos heroes feitas em 2 de dezembro de 2026. As descrições limitam-se ao conteúdo observado. O Restaurante Monreal está identificado como conceito de redesign. Não foram acrescentados objetivos, serviços realizados ou resultados comerciais sem confirmação.

1. Edita `src/data/projects.js` para alterar a URL, categoria, imagem ou seleção da Home (`featured: true`).
2. Edita o nome, tipo e descrição em `portfolio.projects[id]` nos dois ficheiros de tradução.
3. Guarda imagens adicionais em `public/assets/images/projects/` e associa-as à propriedade `images`, se necessário.
4. O link privado Kamba fica apenas em `pendingProjects`, sem cartão público, até ser confirmado um endereço acessível e a sua relação com KAMBA+.

Os filtros usam `food`, `hospitality`, `retail`, `business` e `creative`. Home e portefólio partilham o mesmo componente de cartão. Os detalhes usam `<dialog>` nativo, com foco, Escape, anterior/seguinte e regresso ao botão de origem. Cada URL original abre apenas pelo botão “Visitar website”.

Os totais `100` clientes, `60` projetos e `7` membros estão centralizados em `site.stats`. São valores fornecidos pelo responsável, independentes da quantidade de projetos selecionados para a galeria. A contagem anima uma vez por entrada na página, durante 1,4 segundos; o valor final está sempre no HTML e é lido sem animação por leitores de ecrã.


## Movimento e acessibilidade

- Títulos divididos em linhas e palavras com SplitType, com máscara vertical, em todas as páginas e na navegação interna.
- Títulos das restantes secções revelados linha a linha via ScrollTrigger. O split é recalculado no resize.
- A palavra EPIK percorre sete fontes locais em ciclos de 14 segundos. Cada fonte usa a inicial ou uma letra do nome de um membro da equipa.
- As sete famílias tipográficas são distribuídas via Fontsource sob SIL Open Font License; não há pedidos ao Google Fonts.
- Galeria com entrada escalonada via `ScrollTrigger.batch`, skew máximo de 3 graus baseado na velocidade e direção do scroll, e regresso suave à posição neutra. Em dispositivos de toque, a intensidade cai para metade.
- Três camadas separadas: artigo para a entrada, `.project-motion` para o scroll e `.project-surface` para hover/foco. Isso evita conflitos de transformações.
- O painel suporta objetivos, serviços, imagem principal e imagens adicionais opcionais, URL real, anterior/seguinte e teclado.
- `prefers-reduced-motion` desativa as animações e o scroll suave.
- `gsap.matchMedia().revert()` limpa animações e ScrollTriggers ao sair da página.
- Lenis partilha o ticker do GSAP com ScrollTrigger; os links de âncora funcionam e a inércia é interrompida nas mudanças de página. Ajusta `lerp` em `src/animations/smooth-scroll.js` para alterar a suavidade, sem mudar a velocidade da roda.
- Navegação por teclado, skip link, foco visível e labels de formulário.
- Menu móvel com Escape, controlo de foco e conteúdo de fundo inerte.
- Fontes Inter servidas localmente, sem pedidos ao Google Fonts.

## Publicar noutro alojamento

```bash
npm ci
npm run build
npm run check
```

Publica o conteúdo de `dist/` num alojamento estático que sirva `index.html` por diretório. Não é necessária uma regra SPA que redirecione tudo para a raiz. Configura o alojamento para usar `404.html` em páginas desconhecidas. Em Vercel ou Netlify, usa `npm run build` como build command e `dist` como output directory. Atualiza primeiro `site.origin` para o domínio final e recompila.

O domínio desta entrega é uma publicação privada para revisão. A publicação no domínio oficial e a ligação de serviços externos ficam dependentes da configuração final do proprietário.

## Verificações desta entrega

- `npm run build` concluiu a pré-renderização e a compilação de produção.
- `npm run check` confirmou as 12 páginas traduzidas, paridade de traduções, hierarquia de headings, metadados, 428 ligações/âncoras locais e assets.
- O código inclui modos de movimento reduzido e mecanismos de limpeza para animações, listeners e ScrollTriggers.
- A navegação, o lightbox e as novas animações devem ser revistos em browsers e dispositivos físicos antes do lançamento final.

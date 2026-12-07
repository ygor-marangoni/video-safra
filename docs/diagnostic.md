# Diagnóstico técnico inicial

## Projeto original Safra Field

- Origem somente para leitura: `C:\Users\drz\Desktop\Pessoal\Safra`.
- A versão local é uma landing page estática, composta por `index.html`, `styles.css` e `script.js`; não há aplicação React nem dependências npm para executar.
- A hierarquia é dividida em navegação, hero, demonstração, módulos, benefícios, recursos, planos, atendimento, comparação e FAQ. Os elementos ficam identificáveis no HTML por classes e atributos `data-*`.
- A identidade usa DM Sans variável. Tokens principais extraídos de `styles.css`: floresta `#0b2e1f`, profundo `#08261a`, folha `#235640`, dourado `#e8a033`, papel `#f4f1ea`, branco `#fffdf8`, tinta `#142b22` e texto secundário `#526159`.
- O projeto não contém GSAP. `script.js` controla menu, rolagem da demonstração, estados dos recursos e revelações com listeners, `IntersectionObserver` e classes CSS. O CSS inclui a acomodação da hero e transições de componentes; a composição da mão e do telefone está separada em imagens.
- O mockup de telefone da hero usa `hero-agronomo.webp` (mão, telefone e tela vazia, RGBA) com `hero-safra-app.webp` como textura de tela. As dimensões originais da posição da tela vêm de `.hero-scene__device`: x 35,55%, y 4,78%, largura 34,13%, altura 71% sobre o asset quadrado de 1254 px. Esse encaixe é reproduzido nas cenas.
- O conjunto de assets inclui mockups transparentes de telefone, capturas do produto, fotografias com o app em contexto agrícola e imagens do painel em tablet. As imagens prioritárias estão em [assets-inventory.md](assets-inventory.md).
- O site publicado não respondeu ao primeiro teste de rede por PowerShell. A captura de produção tentará compará-lo via Chromium e registrará se a origem remota estiver acessível. O site local continua sendo a fonte principal.

## Projeto Remotion anterior da Merco

- Origem somente para leitura: `C:\Users\drz\Desktop\Pessoal\Fruteira 3D\videos\merco`.
- Base existente: Remotion CLI/Remotion 4.0.539, React 19.3.1, TypeScript 5.9.3 e pnpm 12.16.1 no monorepo. A pasta de vídeo tinha ligação para `node_modules` do monorepo, e o manifesto dependia de `@fruteira/3d` como workspace.
- Reaproveitamento técnico: composição 1080 × 1920, uso de `Sequence`, `AbsoluteFill`, `Img`, `Audio`, `staticFile`, easing cúbico e entrada/saída por clip-path. O módulo anterior também documenta uma trilha Merco original, sintetizada com efeitos sem samples externos.
- Não foram copiados personagens, falas, cenas ou imagens da Fruteira. O novo repositório remove dependências de workspace e manterá um lockfile independente, porque o lock original depende do workspace monorepo.
- O novo projeto usa o mesmo Remotion e React do projeto anterior; acrescenta Playwright para capturas próprias. Three.js não será adicionado: as imagens fotográficas e os mockups originais já resolvem os planos sem geometria 3D extra.

## Recursos e mockups

- Já existem assets suficientes para as cenas fotográficas: o MacBook fornecido (`3154 × 2103`), hero com telefone e mão, mockups web/mobile, uso do app no cafezal e tablet em mesa. A captura `Hero section.png` (`1902 × 1012`) é mantida como fallback do site.
- Não foi necessário solicitar geração de imagens; o site fornece fotografia editorial e mockups com telas originais. A composição do vídeo usará capturas locais reais para representar o website e os próprios assets do Safra para aparelhos e contextos.
- Serão produzidos enquadramentos distintos com as fotografias de MacBook, telefone e tablet, usando recortes/câmera em planos independentes. A interface não será gerada por IA.

## Dependências e verificações

- Remotion, React e TypeScript: versões compatíveis com a base técnica existente.
- Playwright: captura desktop, mobile, seções, página completa e tentativas de comparar o publicado.
- FFmpeg/FFprobe: análise da referência e codificação H.264/AAC em MP4.
- Python/Pillow: contact sheets de referência e preparação visual auxiliar.
- A documentação oficial do Remotion confirma o uso de composição determinística com `useCurrentFrame`, `interpolate`, `spring`, `staticFile` e renderização CLI H.264. Ver [Render your video](https://www.remotion.dev/docs/render), [interpolate](https://www.remotion.dev/docs/interpolate) e [Encoding guide](https://www.remotion.dev/docs/encoding/).

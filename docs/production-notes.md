# Produção e reprodução

## Capturas do website

Todas as capturas usadas na composição foram feitas a partir da cópia servida localmente em `http://127.0.0.1:8765/`. O arquivo `capture-site/index.html` nunca é aberto por `file://`. O servidor está em `scripts/serve-capture-site.mjs`; rode `npm run serve` antes de capturar.

O navegador de automação não conseguiu iniciar Chromium pelo Playwright (`spawn EPERM`). As capturas incluídas foram realizadas no Chrome já aberto via Chrome DevTools, com viewport e device scale controlados. `scripts/capture-website.mjs` permanece como procedimento reexecutável quando Chromium puder ser iniciado.

Na revisão visual foi identificado que `desktop-scroll-composite.png` continha espaços vazios nos cards de benefícios. O arquivo e `section-benefits.png` foram retirados das cenas e mantidos apenas para auditoria. A composição atual usa capturas locais com as imagens carregadas: `desktop-laptop-screen.jpg` (1280 × 972), `mobile-hero-local.png` e `mobile-features-local.png` (390 × 844 em DPR 3). As duas capturas mobile foram feitas após percorrer o site e confirmar 61/61 imagens carregadas. A cena de navegação alterna entre as capturas reais `section-demo.png`, `section-modules.png` e `section-compare.png`; ela não usa o composite antigo.

O processo de captura automático está atualizado para promover imagens lazy para eager, percorrer todas as seções, aguardar `decode()` e falhar se alguma imagem ficar sem carregar. Neste sandbox, o Playwright ainda não pode iniciar um novo Chrome (`spawn EPERM`); por isso, as capturas revistas foram feitas pela sessão Chrome já aberta, sempre em `http://127.0.0.1:8765/`, nunca por `file://`.

## Renderização

O render server-side do Remotion não pode lançar processos filhos no ambiente (`spawn EPERM` ao iniciar Chrome). A renderização foi transferida para o modo client-side do Remotion Studio, disponível na versão instalada, usando WebCodecs/Mediabunny. A cena importa `<Audio>` de `@remotion/media`, compatível com esse modo. Rspack foi ativado para evitar o serviço esbuild nativo bloqueado pelo sandbox.

Para editar e renderizar novamente em um ambiente normal:

1. Instale as dependências listadas em `package.json` (`npm install`; o projeto anterior usava pnpm, mas seu lock dependia do workspace Fruteira e não era compatível).
2. Rode `npm run serve` para executar o Safra localmente.
3. Rode `npm run dev` e escolha **Client-side render** no seletor ao lado de Render para usar WebCodecs. A composição contém `Safra60`, `Safra30`, `SafraNoMusic`, `Safra4K` e `SafraCover`.
4. Para render server-side com Chrome/FFmpeg em uma máquina sem a restrição de processos, use os scripts `render:60`, `render:30`, `render:no-music`, `render:4k` e `render:cover`.

As dependências locais deste ambiente foram ligadas ao cache pnpm já instalado porque `NPM_CONFIG_OFFLINE=true` e o registry npm não estava disponível. Os links estão apenas em `node_modules` (ignorado por Git); `package.json` mantém as versões necessárias para instalação independente.

## Áudio de referência

FFprobe confirmou 27,07 s, AAC HE estéreo a 48 kHz; FFmpeg mediu pico de aproximadamente −0,45 dBFS e RMS integrado de −20,18 dBFS. O áudio original foi usado apenas para análise e não foi incluído. A trilha e os efeitos vêm do pacote Merco sintetizado e documentado em `public/audio/ORIGIN.md`.

## Limites do ambiente

- O screenshot bruto `desktop-full-page.png` antigo continua inadequado para a composição porque seus elementos de `IntersectionObserver` ficaram vazios; as cenas revisadas usam capturas locais carregadas e verificadas.
- A comparação com o site publicado não ficou disponível por restrição de rede. A fonte visual usada é a cópia local do projeto original.
- O master 4K será tentado somente se o render em navegador e a memória disponíveis permitirem; a versão 1080 × 1920 é a entrega principal.

# Nova referência de motion

Fonte: `../video motion quero o mais proximo.mp4`. FFprobe: 720 × 1280, 30 fps, 1.069 quadros, duração de vídeo de 35,63 s. Todos os quadros foram extraídos para `docs/reference-new/frames`; folhas de contato de 0,5 s estão em `docs/reference-new/sheets`. `scripts/analyze-new-reference.py` mediu luminância e diferença entre quadros para todos os 1.069 frames; os resultados estão em `frame-metrics.json`. Os maiores picos de mudança ocorreram em 4,27 s, 17,43 s e 30,37 s. Foi feita leitura das folhas e inspeção pontual de quadros individuais; a inspeção visual individual de todos os 1.069 quadros ainda não foi concluída.

## Linguagem observada

- 0–3 s: construção de layout escuro, guias e revelação da página; o ponteiro participa da composição.
- 3–7 s: recorte curvo, contorno do objeto, troca de fundo e objeto central que reduz de escala.
- 7–10 s: a página se monta em camadas; cartões e seções deslizam e substituem o objeto inicial.
- 10–17 s: fotografias tornam-se cartões; ponteiro e botões conectam as partes. São usados fundos da identidade do projeto.
- 17–24 s: a página desfila verticalmente, alternando cortes de seções e tela desktop; o produto é mostrado como trabalho de interface.
- 24–30 s: componentes e variações de cor são isolados; em seguida aparecem ilustrações e detalhes mobile.
- 30–35,6 s: montagem final da interface, seguida de assinatura animada em fundo preto.

O vídeo utiliza uma área central com barras pretas superior e inferior em boa parte da peça. Os movimentos de página, cortes e máscaras são mais importantes que os dispositivos; o texto que aparece pertence às interfaces. Não há locução na versão utilizada como referência, mas não foi feita análise detalhada de batidas e transientes do áudio.

## Aplicação no Safra

A montagem ativa está em `src/scenes/WebsiteMotion.tsx`: a página de abertura é seguida por cards que se organizam na seção de benefícios, CTA, FAQ, formulário e uma apresentação gráfica em notebook das funcionalidades, usando um trecho do vídeo do usuário. Há também um cursor animado. A antiga tentativa de sobrepor a gravação a uma página reconstruída foi desativada porque os estados e as animações não coincidiam. Não foram usados elementos ou música da referência. As capturas próprias anteriores vieram da página local via HTTP.

O encerramento adapta a assinatura do projeto `Fruteira 3D/videos/merco`: cor de fundo, cor da marca, assets oficiais, tipografia Figtree e movimento de símbolo e palavra. Os cenários fotográficos de laptop e telefone permanecem apenas nos arquivos do projeto e não são usados na composição ativa; o notebook gráfico é uma camada vetorial própria, com a gravação real aplicada à tela.

Os três ícones da seção “Na prática” foram recuperados dos arquivos originais do projeto nas posições medidas no site local; `scripts/repair-demo-capture.py` documenta a operação. A seção de benefícios foi montada a partir de dois quadros do vídeo enviado, com as imagens originais carregadas; o FAQ e o formulário também usam quadros da gravação. Os scripts de preparação mantêm essas operações reproduzíveis.

## Estado da revisão

TypeScript passou após os ajustes finais de áudio. A prévia do Studio ainda precisa de revisão visual integral e conferência de movimentos, recortes, encaixes e som; o navegador de automação travou durante a inspeção. Nenhum vídeo final foi renderizado nesta revisão. Os arquivos antigos em `out/` não mostram a montagem atual.

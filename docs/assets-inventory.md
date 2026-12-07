# Inventário de assets úteis

Os arquivos originais do Safra foram copiados para `capture-site/` para manter a captura local independente. Os originais em `C:\Users\drz\Desktop\Pessoal\Safra` permanecem intactos.

| Asset original | Cópia neste projeto | Uso previsto |
|---|---|---|
| `Assets/fonts/dm-sans-latin.woff2` e `dm-sans-latin-ext.woff2` | `public/assets/fonts/` | Tipografia original de toda a composição |
| `Assets/generated/hero-agronomo.webp` | `public/assets/website/hero-agronomo.webp` | Asset catalogado; o recorte de mão foi removido da montagem para evitar aparência flutuante |
| `Assets/generated/hero-safra-app.webp` | `public/assets/website/hero-safra-app.webp` | Asset original catalogado; as telas dos dispositivos agora recebem capturas web mobile/desktop reais |
| `Assets/generated/cafezal-editorial.webp` | `public/assets/website/cafezal-editorial.webp` | Fundo agrícola da hero |
| `Assets/generated/hero-agro-texture.webp` | `public/assets/website/hero-agro-texture.webp` | Textura de apoio e possíveis recortes de campo |
| `Assets/generated/mockup-web.webp` | `public/assets/website/mockup-web.webp` | Mockup fotográfico transparente do app em smartphone |
| `Assets/generated/mockup-mobile-900.webp` | `public/assets/website/mockup-mobile-900.webp` | Enquadramento alternativo de telefone |
| `Assets/generated/tela-inicial-web.webp` | `public/assets/website/tela-inicial-web.webp` | Captura alta da tela do app |
| `Assets/generated/benefit-offline-final.webp` | `public/assets/website/benefit-offline-final.webp` | Agrônoma com telefone no cafezal; cena contextual |
| `Assets/generated/benefit-organizacao-v3.webp` | `public/assets/website/benefit-organizacao-v3.webp` | Tablet em mesa de trabalho; plano de produto |
| `Assets/generated/benefit-produtividade-v2.webp` | `public/assets/website/benefit-produtividade-v2.webp` | Agrônomo com tablet entre cafezais |
| `Assets/generated/benefit-safra-ia-v5.webp` | `public/assets/website/benefit-safra-ia-v5.webp` | UI do app e contexto de uso |
| `Assets/generated/benefit-tudo-em-um-v3.webp` | `public/assets/website/benefit-tudo-em-um-v3.webp` | Composição tablet + celular |
| `Assets/generated/resource-*.webp` | `public/assets/website/` | Close-ups de recursos/capturas para detalhes de interface |
| `Assets/generated/demo-step-*.webp` | `public/assets/website/` | Prática, visitas, propriedade e uso offline |
| `Assets/logoicon.svg` e `logoicon verde escura.svg` | `public/assets/brand/` | Marca do produto, detalhes |
| `Assets/imgi_6_cafezal.jpg`, `imgi_26_talhoes.jpg` | `public/assets/textures/` | Fotografias originais de café e talhões |
| `Hero section.png` fornecido na pasta de trabalho | `public/assets/website/hero-section.png` | Fallback para a captura desktop real |
| Capturas feitas no Chrome local via `http://127.0.0.1:8765/` | `public/assets/screenshots/` | Hero desktop/mobile e screenshots reais das seções; Playwright permanece como script reexecutável |
| Capturas do Chrome em HTTP local, após forçar e decodificar imagens lazy | `desktop-laptop-screen.jpg`, `mobile-hero-local.png`, `mobile-features-local.png` | Capturas reais, com confirmação de 61/61 imagens carregadas; telas de desktop e celular |
| `desktop-scroll-composite.png` e `section-benefits.png` antigos | `public/assets/screenshots/` | Mantidos para auditoria; excluídos da composição porque continham espaços de imagens vazios |
| Mockups fotográficos gerados com telas vazias | `public/assets/mockups/macbook-studio-v1.png`, `phone-pair-studio-v1.png`, `safra-final-device-scene-v1.png` | Cenários 04, 05 e 09; telas recebem as capturas locais no Remotion |
| `MacBook mockup.png` fornecido na pasta de trabalho | `public/assets/mockups/macbook-reference.png` | Referência de acabamento fotográfico; não aparece com a interface de outra marca no vídeo |
| `logo-merco.svg` e `merco-simbolo.svg` fornecidos | `public/assets/brand/` | Avatar da resposta e assinatura final da Merco |
| Trilha/effects sintetizados no Remotion Merco anterior | `public/audio/` | Música editorial e acentos sonoros discretos |
| Frames originais de `video-referencia.mp4` | `docs/reference-frames/` | Contact sheets para análise; não entram no vídeo final |

## Conjunto de enquadramentos

As cenas usam enquadramentos de chat, construção de interface, fotografia contextual original do Safra Field, notebook de estúdio, par de celulares, close-ups da UI original, navegação de capturas reais do site e composição final de notebook com celular. O recorte isolado da mão não é usado. As capturas vieram do site servido localmente por HTTP; os cenários de mockup têm telas vazias e recebem conteúdo real depois. Os prompts e os destinos estão em `image-generation-prompts.md`.

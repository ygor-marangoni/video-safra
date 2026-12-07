export const FPS = 60;
// Rates map the 60 fps motion keyframes to a slower real-time timeline.
export const CHAT_RATE = 0.5;
export const WEBSITE_RATE = 0.75;
export const SIGNATURE_RATE = 0.5;
export const INTRO_SECONDS = 2.8 / CHAT_RATE;
// The notebook transition starts at 23.3 seconds on the full timeline.
export const LOWER_START = 450;
export const NOTEBOOK_START = (23.3 - INTRO_SECONDS) * 60 * WEBSITE_RATE;
export const WEBSITE_END = NOTEBOOK_START + 426;
export const WEBSITE_SECONDS = (WEBSITE_END / 60) / WEBSITE_RATE;
export const SIGNATURE_START = INTRO_SECONDS + WEBSITE_SECONDS;
export const DURATION_SECONDS = SIGNATURE_START + 4.8;
export const TOTAL_FRAMES = Math.round(FPS * DURATION_SECONDS);
export const SIZE = {width: 1080, height: 1920} as const;

export const COLORS = {
  forest: '#0b2e1f',
  deep: '#08261a',
  leaf: '#235640',
  gold: '#e8a033',
  paper: '#f4f1ea',
  white: '#fffdf8',
  ink: '#142b22',
  muted: '#526159',
  black: '#050705',
} as const;

export const SCENES = [
  {id: 'chat', label: 'O pedido', start: 0, end: INTRO_SECONDS},
  {id: 'website', label: 'Página contínua', start: INTRO_SECONDS, end: SIGNATURE_START},
  {id: 'signature', label: 'Assinatura Merco', start: SIGNATURE_START, end: DURATION_SECONDS},
] as const;

export const toFrames = (seconds: number, fps: number) => Math.round(seconds * fps);

import React from 'react';
import {AbsoluteFill, Sequence, staticFile, useVideoConfig} from 'remotion';
import {Audio} from '@remotion/media';
import {ChatIntro} from './scenes/ChatIntro';
import {MercoSignature} from './scenes/MercoSignature';
import {WebsiteMotion} from './scenes/WebsiteMotion';
import {CHAT_RATE, DURATION_SECONDS, INTRO_SECONDS, LOWER_START, NOTEBOOK_START, SIGNATURE_START, WEBSITE_RATE, toFrames} from './config/timeline';

type Props = {musicEnabled?: boolean};
type Cue = {at: number; file: string; volume: number; length: number};

const cues: Cue[] = [
  {at: 0.50 / CHAT_RATE, file: 'click.wav', volume: 0.14, length: 0.24},
  {at: (80 / 60) / CHAT_RATE, file: 'align.wav', volume: 0.09, length: 0.40},
  {at: INTRO_SECONDS - .05, file: 'sweep.wav', volume: 0.07, length: 0.58},
  {at: INTRO_SECONDS + 240 / (60 * WEBSITE_RATE), file: 'settle.wav', volume: 0.08, length: 0.58},
  {at: INTRO_SECONDS + 450 / (60 * WEBSITE_RATE), file: 'mobile-r6.wav', volume: 0.07, length: 0.5},
  {at: INTRO_SECONDS + (LOWER_START + (NOTEBOOK_START - LOWER_START) * 250 / 390) / (60 * WEBSITE_RATE), file: 'align.wav', volume: 0.06, length: 0.50},
  {at: INTRO_SECONDS + NOTEBOOK_START / (60 * WEBSITE_RATE), file: 'sweep.wav', volume: 0.07, length: 0.58},
  {at: SIGNATURE_START, file: 'brand-pull-r5.wav', volume: 0.16, length: 0.72},
];

const SceneAt: React.FC<{start: number; end: number; fps: number; children: React.ReactNode}> = ({start, end, fps, children}) => (
  <Sequence from={toFrames(start, fps)} durationInFrames={toFrames(end - start, fps)}>{children}</Sequence>
);

export const SafraShowcase: React.FC<Props> = ({musicEnabled = true}) => {
  const {fps, width} = useVideoConfig();
  const scale = width / 1080;
  return (
    <AbsoluteFill style={{background: '#030403'}}>
      <style>{`@font-face{font-family:'DM Sans';src:url('${staticFile('assets/fonts/dm-sans-latin.woff2')}') format('woff2');font-style:normal;font-weight:100 1000;font-display:swap}@font-face{font-family:'DM Sans';src:url('${staticFile('assets/fonts/dm-sans-latin-ext.woff2')}') format('woff2');font-style:normal;font-weight:100 1000;font-display:swap}`}</style>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `scale(${scale})`, transformOrigin: 'top left', overflow: 'hidden'}}>
        <SceneAt start={0} end={INTRO_SECONDS} fps={fps}><ChatIntro/></SceneAt>
        <SceneAt start={INTRO_SECONDS} end={SIGNATURE_START} fps={fps}><WebsiteMotion/></SceneAt>
        <SceneAt start={SIGNATURE_START} end={DURATION_SECONDS} fps={fps}><MercoSignature/></SceneAt>
      </div>
      {musicEnabled && (
        <Sequence from={0} durationInFrames={toFrames(DURATION_SECONDS, fps)}>
          <Audio src={staticFile('audio/fashion-minimal-penguinmusic.mp3')} volume={(frame) => {
            const fadeIn = Math.min(1, frame / (fps * .7));
            const fadeOut = Math.min(1, Math.max(0, (toFrames(DURATION_SECONDS, fps) - frame) / (fps * 1.2)));
            return .28 * Math.min(fadeIn, fadeOut);
          }}/>
        </Sequence>
      )}
      {cues.map((cue, i) => (
        <Sequence key={`${cue.file}-${i}`} from={toFrames(cue.at, fps)} durationInFrames={toFrames(cue.length, fps)}>
          <Audio src={staticFile(`audio/${cue.file}`)} volume={cue.volume}/>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

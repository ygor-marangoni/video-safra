import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {easeInOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';

// Crops from the actual website, kept as captured. These are stills, not a recording.
export const LiveWebsite: React.FC = () => {
  const frame = useMotionFrame();
  const p = easeInOut(frame, 0, 180);
  const reveal = easeInOut(frame, 86, 98);
  return <AbsoluteFill style={{background: '#f4f1ea', overflow: 'hidden'}}>
    <Img src={staticFile('assets/screenshots/mobile-features-local.png')} style={{position: 'absolute', width: 1080, height: 2337, top: -280 - 150 * p, left: 0, transform: `scale(${1.02 + .04 * p})`}}/>
    <AbsoluteFill style={{background: '#f4f1ea', overflow: 'hidden', clipPath: `inset(0 ${100 * (1 - reveal)}% 0 0)`}}>
      <Img src={staticFile('assets/screenshots/section-compare.png')} style={{position: 'absolute', width: 2300, height: 'auto', left: -100 - 70 * p, top: 260, maxWidth: 'none', transform: `scale(${1.02 + .04 * p})`, transformOrigin: 'top left'}}/>
    </AbsoluteFill>
  </AbsoluteFill>;
};

import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {easeInOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';

export const HeroReveal: React.FC = () => {
  const frame = useMotionFrame();
  const push = easeInOut(frame, 0, 180);
  return (
    <AbsoluteFill style={{background: '#f9f7ee', overflow: 'hidden'}}>
      <Img src={staticFile('assets/screenshots/mobile-hero-local.png')} style={{position: 'absolute', width: 1100, height: 2381, left: -10, top: -70, transform: `translateY(${interpolate(push, [0, 1], [10, -190])}px) scale(${1.005 + .035 * push})`, transformOrigin: 'center center'}}/>
    </AbsoluteFill>
  );
};

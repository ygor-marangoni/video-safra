import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {easeInOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';

export const AssetShowcase: React.FC = () => {
  const frame = useMotionFrame();
  const motion = easeInOut(frame, 0, 150);
  return (
    <AbsoluteFill style={{background: '#f4f1ea', overflow: 'hidden'}}>
      <Img src={staticFile('assets/screenshots/mobile-features-local.png')} style={{position: 'absolute', width: 1080, height: 2337, left: 0, top: -120 - motion * 290, transform: `scale(${1.015 + motion * .025})`, transformOrigin: 'center center'}}/>
    </AbsoluteFill>
  );
};

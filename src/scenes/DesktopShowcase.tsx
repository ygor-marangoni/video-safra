import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {COLORS} from '../config/timeline';
import {easeInOut, easeOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';

export const DesktopShowcase: React.FC = () => {
  const frame = useMotionFrame();
  const enter = easeOut(frame, 0, 25);
  const push = easeInOut(frame, 10, 126);
  const exit = easeInOut(frame, 116, 132);
  return (
    <AbsoluteFill style={{background: '#080a08', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: enter * (1 - exit), transform: `translate(${interpolate(push, [0, 1], [12, -15])}px, ${interpolate(push, [0, 1], [24, -50])}px) scale(${1.015 + 0.08 * push})`, transformOrigin: '54% 50%'}}>
        <Img src={staticFile('assets/mockups/macbook-studio-v1.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}}/>
        <div style={{position: 'absolute', left: '6.1%', top: '32.9%', width: '63.8%', height: '27.4%', overflow: 'hidden', clipPath: 'polygon(0.4% 0%, 98.6% 0.5%, 100% 98.7%, 1.4% 100%)'}}>
          <Img src={staticFile('assets/screenshots/desktop-laptop-screen.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top'}}/>
        </div>
      </div>
      <div style={{position: 'absolute', top: 150, left: 76, color: COLORS.white, fontFamily: 'DM Sans, Arial, sans-serif', opacity: (1 - exit) * enter, transform: `translateY(${14 * (1 - enter)}px)`}}>
        <div style={{fontSize: 17, fontWeight: 700, letterSpacing: '.15em', color: '#ccd8cc', textTransform: 'uppercase'}}>Safra Field / desktop</div>
        <div style={{fontSize: 24, fontWeight: 500, letterSpacing: '-.02em', marginTop: 12, color: '#eeeae1'}}>Design e desenvolvimento web.</div>
      </div>
    </AbsoluteFill>
  );
};

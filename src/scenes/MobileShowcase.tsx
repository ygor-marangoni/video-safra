import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {COLORS} from '../config/timeline';
import {easeInOut, easeOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';

export const MobileShowcase: React.FC = () => {
  const frame = useMotionFrame();
  const enter = easeOut(frame, 0, 26);
  const focus = easeInOut(frame, 34, 100);
  const exit = easeInOut(frame, 119, 137);
  const camera = interpolate(focus, [0, 1], [0.98, 1.045]);
  return (
    <AbsoluteFill style={{background: '#101310', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: enter * (1 - exit), transform: `translateY(${18 * (1 - enter)}px) scale(${camera})`, transformOrigin: '50% 52%'}}>
        <Img src={staticFile('assets/mockups/phone-pair-studio-v1.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}}/>
        <div style={{position: 'absolute', left: '39.1%', top: '21.4%', width: '43.2%', height: '53.2%', overflow: 'hidden', borderRadius: '8.5% / 3.2%', background: COLORS.paper}}>
          <Img src={staticFile('assets/screenshots/mobile-hero-local.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top'}}/>
        </div>
        <div style={{position: 'absolute', left: '13.4%', top: '30.8%', width: '20.9%', height: '39.4%', overflow: 'hidden', borderRadius: '9% / 2.5%', background: COLORS.paper, transform: 'perspective(900px) rotateY(-3deg) rotateZ(-1deg)'}}>
          <Img src={staticFile('assets/screenshots/mobile-features-local.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 45%'}}/>
        </div>
      </div>
      <div style={{position: 'absolute', left: 78, top: 156, color: COLORS.white, fontFamily: 'DM Sans, Arial, sans-serif', opacity: enter * (1 - exit), transform: `translateY(${14 * (1 - enter)}px)`}}>
        <div style={{fontSize: 17, fontWeight: 700, letterSpacing: '.15em', color: '#c9d9cc'}}>SAFRA FIELD / MOBILE</div>
        <div style={{fontSize: 23, fontWeight: 500, letterSpacing: '-.025em', marginTop: 12, color: '#eeeae1'}}>O site, em cada tela.</div>
      </div>
    </AbsoluteFill>
  );
};

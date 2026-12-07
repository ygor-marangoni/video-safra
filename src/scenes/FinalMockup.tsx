import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {COLORS} from '../config/timeline';
import {easeInOut, easeOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';

export const FinalMockup: React.FC = () => {
  const frame = useMotionFrame();
  const reveal = easeOut(frame, 0, 34);
  const camera = easeInOut(frame, 14, 218);
  const exit = easeInOut(frame, 220, 240);
  const scale = interpolate(camera, [0, 1], [1.005, 1.075]);
  const x = interpolate(camera, [0, 1], [8, -12]);
  return (
    <AbsoluteFill style={{background: '#0b0d0b', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, opacity: reveal * (1 - exit), transform: `translateX(${x}px) scale(${scale})`, transformOrigin: '51% 52%'}}>
        <Img src={staticFile('assets/mockups/safra-final-device-scene-v1.png')} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover'}}/>
        <div style={{position: 'absolute', left: '16.4%', top: '37.6%', width: '62.8%', height: '24.8%', overflow: 'hidden', clipPath: 'polygon(0.4% 0%, 98.4% 0.7%, 100% 98.7%, 1.4% 100%)'}}>
          <Img src={staticFile('assets/screenshots/desktop-laptop-screen.jpg')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top'}}/>
        </div>
        <div style={{position: 'absolute', left: '10.4%', top: '51.3%', width: '16.6%', height: '21.5%', overflow: 'hidden', borderRadius: '10% / 3.2%', background: COLORS.paper}}>
          <Img src={staticFile('assets/screenshots/mobile-hero-local.png')} style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top'}}/>
        </div>
      </div>
      <div style={{position: 'absolute', left: 76, top: 180, color: COLORS.white, fontFamily: 'DM Sans, Arial, sans-serif', opacity: reveal * (1 - exit), transform: `translateY(${12 * (1 - reveal)}px)`}}>
        <div style={{fontSize: 17, fontWeight: 700, letterSpacing: '.16em', color: '#d2ddd2'}}>SAFRA FIELD</div>
        <div style={{fontSize: 24, fontWeight: 500, letterSpacing: '-.025em', marginTop: 12, color: '#eeeae1'}}>Web design & desenvolvimento</div>
      </div>
    </AbsoluteFill>
  );
};

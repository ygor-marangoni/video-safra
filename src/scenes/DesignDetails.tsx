import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {easeInOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';

const shots = [
  {src: 'desktop-hero-4k.png', width: 2100, height: 1181, x: -60, y: 330},
  {src: 'desktop-hero-4k.png', width: 2750, height: 1547, x: -1590, y: 180},
  {src: 'mobile-hero-local.png', width: 1080, height: 2337, x: 0, y: -280},
  {src: 'mobile-features-local.png', width: 1080, height: 2337, x: 0, y: -380},
];

export const DesignDetails: React.FC = () => {
  const frame = useMotionFrame();
  return <AbsoluteFill style={{background: '#f9f7ee', overflow: 'hidden'}}>
    {shots.map((shot, i) => {
      const local = frame - i * 45;
      if (local < 0 || local >= 51) return null;
      const p = easeInOut(local, 0, 45);
      const wipe = i ? 100 * (1 - easeInOut(local, 0, 7)) : 0;
      return <AbsoluteFill key={i} style={{overflow: 'hidden', background: '#f9f7ee', clipPath: `inset(0 ${wipe}% 0 0)`}}>
        <Img src={staticFile(`assets/screenshots/${shot.src}`)} style={{position: 'absolute', width: shot.width, height: shot.height, left: shot.x, top: shot.y, maxWidth: 'none', clipPath: i < 2 ? 'inset(0 0 24% 0)' : undefined, transform: `translateX(${(i % 2 ? 65 : -30) * p}px) scale(${1.01 + .045 * p})`, transformOrigin: 'center center'}}/>
      </AbsoluteFill>;
    })}
  </AbsoluteFill>;
};

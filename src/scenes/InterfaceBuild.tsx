import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {useMotionFrame} from '../animations/useMotionFrame';
import {easeInOut} from '../animations/easing';

// Four tight views of the actual locally captured website. Each image keeps its
// proportions; the moving viewport provides the crop and the transition.
const takes = [
  {src: 'desktop-hero-4k.png', start: 0, end: 39, width: 2150, height: 1209, x: -80, y: 320, drift: 20, bg: '#f9f7ee'},
  {src: 'desktop-hero-4k.png', start: 39, end: 78, width: 2860, height: 1609, x: -1700, y: 180, drift: 100, bg: '#f9f7ee'},
  {src: 'mobile-hero-local.png', start: 78, end: 117, width: 1100, height: 2381, x: -10, y: -100, drift: -30, bg: '#f9f7ee'},
  {src: 'mobile-features-local.png', start: 117, end: 156, width: 1100, height: 2381, x: -10, y: -230, drift: 30, bg: '#f9f7ee'},
];

export const InterfaceBuild: React.FC = () => {
  const frame = useMotionFrame();
  return (
    <AbsoluteFill style={{background: '#f9f7ee', overflow: 'hidden'}}>
      {takes.map((take, i) => {
        const local = frame - take.start;
        if (local < 0 || frame >= take.end + 7) return null;
        const travel = easeInOut(local, 0, take.end - take.start);
        const enter = i === 0 ? easeInOut(local, 0, 9) : easeInOut(local, 0, 7);
        const wipe = interpolate(enter, [0, 1], [100, 0]);
        const scale = interpolate(travel, [0, 1], [1.025, 1.07]);
        return (
          <AbsoluteFill key={take.start} style={{background: take.bg, overflow: 'hidden', clipPath: i === 0 ? undefined : `inset(0 ${wipe}% 0 0)`}}>
            <Img src={staticFile(`assets/screenshots/${take.src}`)} style={{position: 'absolute', width: take.width, height: take.height, maxWidth: 'none', left: take.x, top: take.y, clipPath: i < 2 ? 'inset(0 0 24% 0)' : undefined, transform: `translateX(${take.drift * travel}px) scale(${scale})`, transformOrigin: 'center center'}}/>
          </AbsoluteFill>
        );
      })}
    </AbsoluteFill>
  );
};

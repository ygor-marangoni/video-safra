import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {easeOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';
import {SIGNATURE_RATE} from '../config/timeline';

// Signature adapted from the existing Merco reel: same official artwork and palette.
export const MercoSignature: React.FC = () => {
  const frame = useMotionFrame(SIGNATURE_RATE);
  const zoom = easeOut(frame, 0, 48);
  const wordmark = easeOut(frame, 30, 57);
  const domain = easeOut(frame, 50, 70);
  const scale = Math.exp(Math.log(38) * (1 - zoom));
  return <AbsoluteFill style={{background: '#f2f0e9', overflow: 'hidden'}}>
    <style>{`@font-face{font-family:FigtreeMerco;src:url('${staticFile('assets/fonts/Figtree-SemiBold.woff2')}') format('woff2');font-weight:600}`}</style>
    <div style={{position: 'absolute', inset: 0, clipPath: 'inset(0 0 51% 0)'}}>
      <div style={{position: 'absolute', left: 70, top: 510, width: 225.6, height: 235, transform: `translate(${244.8 * (1 - zoom)}px, ${332.5 * (1 - zoom)}px) scale(${scale})`}}><Img src={staticFile('assets/brand/merco-symbol-r6.svg')} style={{width: '100%', height: '100%'}}/></div>
    </div>
    <div style={{position: 'absolute', left: 333, top: 510, width: 677, height: 235, overflow: 'hidden', clipPath: `inset(0 ${100 * (1 - wordmark)}% 0 0)`}}><Img src={staticFile('assets/brand/merco-logo.svg')} style={{position: 'absolute', left: -263, width: 940, height: 235, maxWidth: 'none', transform: `translateX(${50 * (1 - wordmark)}px)`}}/></div>
    <AbsoluteFill style={{background: '#d32c17', opacity: 1 - easeOut(frame, 2, 9), pointerEvents: 'none'}}/>
    <div style={{position: 'absolute', left: 90, right: 90, top: 970, fontFamily: 'FigtreeMerco, Arial, sans-serif', fontSize: 90, fontWeight: 600, lineHeight: 1.07, letterSpacing: '-.045em', color: '#171916'}}>{['Entre em contato', 'para conhecer', 'nosso portfólio'].map((line, i) => {const p = easeOut(frame, 45 + i * 9, 58 + i * 9); return <div key={line} style={{overflow: 'hidden'}}><div style={{transform: `translateY(${110 * (1 - p)}%)`}}>{line}{i === 2 && <span style={{color: '#d32c17'}}>.</span>}</div></div>;})}</div>
    <div style={{position: 'absolute', left: 90, top: 1395, fontFamily: 'FigtreeMerco, Arial, sans-serif', fontSize: 61, color: '#d32c17', clipPath: `inset(0 ${100 * (1 - domain)}% 0 0)`, transform: `translateY(${20 * (1 - domain)}px)`}}>mercoestudio.com.br ↗</div>
  </AbsoluteFill>;
};

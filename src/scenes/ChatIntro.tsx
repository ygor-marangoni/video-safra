import React from 'react';
import {AbsoluteFill, Img, interpolate, staticFile} from 'remotion';
import {CHAT_RATE, COLORS} from '../config/timeline';
import {easeInOut, easeOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';

type BubbleProps = {
  from: 'left' | 'right';
  start: number;
  text: string;
  sender: string;
  reply?: boolean;
};

const Bubble: React.FC<BubbleProps> = ({from, start, text, sender, reply = false}) => {
  const frame = useMotionFrame(CHAT_RATE);
  const entrance = easeOut(frame, start, start + 18);
  const opacity = interpolate(frame, [start, start + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const exit = easeInOut(frame, 150, 167);
  const direction = from === 'left' ? -1 : 1;
  return (
    <div style={{position: 'absolute', left: from === 'left' ? 52 : undefined, right: from === 'right' ? 52 : undefined, top: reply ? 1050 : 610, width: 976, display: 'flex', flexDirection: from === 'left' ? 'row' : 'row-reverse', alignItems: 'flex-end', gap: 18, opacity: opacity * (1 - exit), transform: `translateX(${direction * 64 * (1 - entrance)}px) scale(${0.985 + 0.015 * entrance})`}}>
      <div style={{width: 72, height: 72, flex: '0 0 72px', borderRadius: 50, background: reply ? '#d9e3d6' : COLORS.forest, display: 'grid', placeItems: 'center', overflow: 'hidden', border: `1px solid ${reply ? '#e5eee2' : '#53685b'}`}}>
        {reply
          ? <Img key="merco-reply-avatar" src={staticFile('assets/brand/merco-symbol-r6.svg')} style={{width: 48, height: 48, objectFit: 'contain'}}/>
          : <Img key="safra-client-avatar" src={staticFile('assets/brand/logoicon.svg')} style={{width: 42, height: 42, objectFit: 'contain'}}/>}
      </div>
      <div style={{maxWidth: 866, padding: '25px 28px 30px', borderRadius: reply ? '26px 26px 6px 26px' : '26px 26px 26px 6px', background: reply ? COLORS.forest : '#f7f7f3', color: reply ? COLORS.white : '#171a17', fontFamily: 'DM Sans, Arial, sans-serif'}}>
        <div style={{fontSize: 23, fontWeight: 700, letterSpacing: '.06em', opacity: reply ? 0.72 : 0.63, marginBottom: 10, textTransform: 'uppercase'}}>{sender}</div>
        <div style={{fontSize: 46, lineHeight: 1.18, fontWeight: 500, letterSpacing: '-0.025em'}}>{text}</div>
      </div>
    </div>
  );
};

export const ChatIntro: React.FC = () => {
  const frame = useMotionFrame(CHAT_RATE);
  const headerOut = easeInOut(frame, 150, 167);
  const chatIn = easeOut(frame, 0, 18);
  return (
    <AbsoluteFill style={{background: COLORS.black, overflow: 'hidden'}}>
      <div style={{position: 'absolute', top: 58, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, color: '#f7f7f5', fontFamily: 'DM Sans, Arial, sans-serif', opacity: (0.35 + 0.65 * chatIn) * (1 - headerOut), transform: `translateY(${10 * (1 - chatIn) - 12 * headerOut}px)`}}>
        <Img src={staticFile('assets/brand/logoicon.svg')} style={{width: 42, height: 42, objectFit: 'contain'}}/>
        <span style={{fontSize: 48, fontWeight: 700, letterSpacing: '-.035em'}}>Safra Field</span>
        <span style={{fontSize: 19, fontWeight: 700, letterSpacing: '.14em', color: '#b6c5b8', marginLeft: 14}}>CLIENTE</span>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 146, height: 1, background: 'rgba(255,255,255,.22)', opacity: 1 - headerOut}}/>
      {frame >= 3 && frame < 30 && <div style={{position: 'absolute', left: 52, top: 610, display: 'flex', alignItems: 'center', gap: 18, opacity: easeOut(frame, 3, 10) * (1 - easeInOut(frame, 25, 30))}}>
        <div style={{width: 72, height: 72, borderRadius: '50%', background: COLORS.forest, display: 'grid', placeItems: 'center'}}><Img src={staticFile('assets/brand/logoicon.svg')} style={{width: 42, height: 42}}/></div>
        <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '24px 28px', borderRadius: 28, background: '#f7f7f3'}}>{[0,1,2].map(i => <span key={i} style={{width: 11, height: 11, borderRadius: '50%', background: '#526159', opacity: .35 + .55 * (0.5 + 0.5 * Math.sin((frame - i * 5) * .3)), transform: `translateY(${-3 * (0.5 + 0.5 * Math.sin((frame - i * 5) * .3))}px)`}}/>)}</div>
      </div>}
      <Bubble from="left" start={30} sender="Safra Field" text="Merco, precisamos de um site que mostre todo o potencial do Safra Field. Conseguem?"/>
      <Bubble from="right" start={80} sender="Merco Estúdio" text="Deixa com a gente." reply/>
    </AbsoluteFill>
  );
};

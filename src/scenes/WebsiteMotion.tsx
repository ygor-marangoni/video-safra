import React from 'react';
import {AbsoluteFill, Img, Sequence, interpolate, staticFile, useVideoConfig} from 'remotion';
import {Video} from '@remotion/media';
import {easeInOut, easeOut} from '../animations/easing';
import {useMotionFrame} from '../animations/useMotionFrame';
import {LOWER_START, NOTEBOOK_START, WEBSITE_END, WEBSITE_RATE} from '../config/timeline';

const captures = (name: string) => staticFile(`assets/screenshots/${name}`);
const cards = (index: number) => staticFile(`assets/website/benefit-card-clean-${index}.png`);
const frames = [0, 240, LOWER_START, NOTEBOOK_START];

const Cursor: React.FC<{x: number; y: number; opacity: number}> = ({x,y,opacity}) => <svg viewBox="0 0 42 54" width="42" height="54" style={{position:'absolute',left:x,top:y,zIndex:8,opacity,filter:'drop-shadow(0 3px 4px rgba(0,0,0,.2))',pointerEvents:'none'}} aria-hidden="true"><path d="M4 3 L4 42 L14 32 L21 48 L27 45 L20 29 L35 29 Z" fill="#080b09" stroke="#fff" strokeWidth="3" strokeLinejoin="round"/></svg>;

const Page: React.FC<{frame: number}> = ({frame}) => {
  const enter = easeOut(frame,0,35);
  const p = easeInOut(frame,0,240);
  return <AbsoluteFill style={{background:'#0b3021',overflow:'hidden'}}>
    <div style={{position:'absolute',left:70,top:72,width:940,height:1278,overflow:'hidden',borderRadius:'22px 22px 0 0',clipPath:`inset(0 ${100*(1-enter)}% 0 0)`,transform:`translateY(${32*(1-enter)}px)`}}>
      <Img src={captures('hero-pagina-icons.png')} style={{position:'absolute',left:0,top:-130*p,width:940,height:'auto',maxWidth:'none'}}/>
    </div>
    <Cursor x={interpolate(p,[0,1],[720,600])} y={interpolate(p,[0,1],[375,750])} opacity={easeOut(frame,40,60)*(1-easeInOut(frame,200,235))}/>
  </AbsoluteFill>;
};

const CardsIntoSite: React.FC<{frame: number}> = ({frame}) => {
  const backdrop = easeInOut(frame,100,155);
  const settle = easeInOut(frame,18,115);
  const finish = easeInOut(frame,155,190);
  return <AbsoluteFill style={{background:'#edefea',overflow:'hidden'}}>
    <div style={{position:'absolute',left:-100,top:185,width:1280,overflow:'hidden',opacity:backdrop}}><Img src={captures('benefits-section-local.png')} style={{width:'100%',height:'auto',display:'block'}}/></div>
    {[0,1,2].map(i=>{
      const q=easeOut(frame,i*8,35+i*8);
      const startX=[22,555,288][i],startY=[170,170,760][i];
      const finalX=-100+(204+i*505)*1280/1908,finalY=185+627*1280/1908;
      const x=interpolate(settle,[0,1],[startX,finalX]),y=interpolate(settle,[0,1],[startY,finalY]);
      const size=interpolate(settle,[0,1],[430,490*1280/1908]);
      return <div key={i} style={{position:'absolute',left:x,top:y,width:size,height:size*499/490,borderRadius:15,overflow:'hidden',opacity:q*(1-finish),transform:`translateY(${40*(1-q)}px)`,boxShadow:`0 ${14*(1-settle)}px ${32*(1-settle)}px rgba(9,35,22,.14)`}}><Img src={cards(i+1)} style={{width:'100%',height:'100%',display:'block'}}/></div>;
    })}
    <Cursor x={interpolate(settle,[0,1],[840,780])} y={interpolate(settle,[0,1],[950,420])} opacity={easeOut(frame,60,85)*(1-easeInOut(frame,180,205))}/>
  </AbsoluteFill>;
};

const LowerSections: React.FC<{frame:number}> = ({frame}) => {
  const enter=easeOut(frame,0,28);
  // Retain the full scroll and cursor choreography in the shorter take.
  const motionFrame=frame*(480/(NOTEBOOK_START-LOWER_START));
  const p=easeInOut(motionFrame,15,455);
  const y=interpolate(p,[0,1],[90,-530]);
  return <AbsoluteFill style={{background:'#f8f7f1',overflow:'hidden'}}>
    <div style={{position:'absolute',left:-60,top:y,width:1200,transform:`translateY(${36*(1-enter)}px)`,clipPath:`inset(0 ${100*(1-enter)}% 0 0)`}}>
      <Img src={captures('cta-capture.png')} style={{width:'100%',height:'auto',display:'block'}}/>
      <Img src={captures('faq-capture.png')} style={{width:'100%',height:'auto',display:'block'}}/>
      <Img src={captures('form-capture.png')} style={{width:'100%',height:'auto',display:'block'}}/>
      <Img src={captures('footer-capture.png')} style={{width:'100%',height:'auto',display:'block'}}/>
    </div>
    <Cursor x={interpolate(p,[0,.35,.7,1],[735,840,720,650])} y={interpolate(p,[0,.35,.7,1],[345,640,780,840])} opacity={easeOut(motionFrame,30,50)*(1-easeInOut(motionFrame,440,475))}/>
  </AbsoluteFill>;
};

const NotebookFeatures: React.FC<{frame:number}> = ({frame}) => {
  const {fps}=useVideoConfig();
  const enter=easeOut(frame,0,45);
  const p=easeInOut(frame,20,410);
  const focus=easeInOut(frame,70,300);
  return <AbsoluteFill style={{background:'#0b3021',overflow:'hidden'}}>
    <div style={{position:'absolute',left:40,top:400,width:1000,height:620,transform:`translateY(${200*(1-enter)-30*p}px) scale(${.96+.04*enter+.29*focus})`,transformOrigin:'50% 45%'}}>
      <svg viewBox="0 0 1000 620" width="1000" height="620" style={{position:'absolute',inset:0}} aria-hidden="true"><rect x="95" y="35" width="810" height="469" rx="18" fill="#111713"/><rect x="100" y="40" width="800" height="459" rx="14" fill="#242b25"/><path d="M20 505 H980 L958 528 Q950 535 930 535 H70 Q50 535 42 528 Z" fill="#121913"/><path d="M21 505 H979" stroke="#a1b2a1" strokeOpacity=".5" strokeWidth="2"/><path d="M417 507 H583 Q580 514 568 514 H432 Q420 514 417 507" fill="#667568"/></svg>
      <div style={{position:'absolute',left:108,top:48,width:784,height:441,overflow:'hidden'}}><Video src={staticFile('assets/website/captura-site-usuario.mp4')} muted playbackRate={WEBSITE_RATE} trimBefore={Math.round(9.8*fps)} style={{width:'100%',height:'100%',display:'block'}}/></div>
    </div>
    <Cursor x={interpolate(p,[0,1],[755,480])} y={interpolate(p,[0,1],[680,650])} opacity={easeOut(frame,70,95)*(1-easeInOut(frame,360,410))}/>
  </AbsoluteFill>;
};

const Shot: React.FC<{index:number; frame:number}> = ({index,frame}) => {
  if(index===0)return <Page frame={frame}/>;
  if(index===1)return <CardsIntoSite frame={frame}/>;
  if(index===2)return <LowerSections frame={frame}/>;
  return <NotebookFeatures frame={frame}/>;
};

export const WebsiteMotion: React.FC = () => {
  const frame=useMotionFrame(WEBSITE_RATE);
  const {fps}=useVideoConfig();
  return <AbsoluteFill style={{background:'#050705',overflow:'hidden'}}><div style={{position:'absolute',left:0,top:285,width:1080,height:1350,overflow:'hidden'}}>
    {frames.map((start,index)=>{const end=frames[index+1]??WEBSITE_END;const local=frame-start;const wipe=index?100*(1-easeInOut(local,0,13)):0;return <Sequence key={start} from={Math.round(start*fps/(60*WEBSITE_RATE))} durationInFrames={Math.round((end-start+13)*fps/(60*WEBSITE_RATE))}><AbsoluteFill style={{clipPath:`inset(0 ${wipe}% 0 0)`,overflow:'hidden'}}><Shot index={index} frame={local}/></AbsoluteFill></Sequence>})}
  </div></AbsoluteFill>;
};

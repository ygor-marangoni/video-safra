import React from 'react';
import {Composition} from 'remotion';
import {SafraShowcase} from './SafraShowcase';
import {DURATION_SECONDS, FPS, SIZE, toFrames} from './config/timeline';

const duration60 = toFrames(DURATION_SECONDS, 60);
const duration30 = toFrames(DURATION_SECONDS, 30);
const fourK = {width: SIZE.width * 2, height: SIZE.height * 2};

export const SafraRoot: React.FC = () => (
  <>
    <Composition id="Safra60" component={SafraShowcase} width={SIZE.width} height={SIZE.height} fps={FPS} durationInFrames={duration60} defaultProps={{musicEnabled: true}} />
    <Composition id="Safra30" component={SafraShowcase} width={SIZE.width} height={SIZE.height} fps={30} durationInFrames={duration30} defaultProps={{musicEnabled: true}} />
    <Composition id="SafraNoMusic" component={SafraShowcase} width={SIZE.width} height={SIZE.height} fps={FPS} durationInFrames={duration60} defaultProps={{musicEnabled: false}} />
    <Composition id="Safra4K" component={SafraShowcase} width={fourK.width} height={fourK.height} fps={FPS} durationInFrames={duration60} defaultProps={{musicEnabled: true}} />
    <Composition id="SafraCover" component={SafraShowcase} width={SIZE.width} height={SIZE.height} fps={FPS} durationInFrames={duration60} defaultProps={{musicEnabled: true}} />
  </>
);

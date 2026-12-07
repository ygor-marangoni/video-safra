import {useCurrentFrame, useVideoConfig} from 'remotion';

// All visual keyframes are authored on a 60 fps reference timeline.
export const useMotionFrame = (rate = 1) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return frame * (60 / fps) * rate;
};

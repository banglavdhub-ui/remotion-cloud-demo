import React from 'react';
import { Composition } from 'remotion';
import { Video } from './Video';

export const Root = () => {
  return (
    <Composition
      id="FutureBangladesh"
      component={Video}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={1800}
    />
  );
};

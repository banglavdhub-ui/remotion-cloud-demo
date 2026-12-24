import React from 'react';
import {Composition} from 'remotion';
import {Video} from './Video';

export const Root = () => (
  <Composition
    id="FutureBangladesh"
    component={Video}
    width={720}
    height={1280}
    fps={30}
    durationInFrames={240}
  />
);

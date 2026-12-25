
import React from 'react';
import {
  AbsoluteFill,
  Audio,
  staticFile,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import '@fontsource/noto-sans-bengali/700.css';

const fontFamily = 'Noto Sans Bengali';

const Stars = () => {
  const frame = useCurrentFrame();

  return new Array(70).fill(0).map((_, i) => (
    <div
      key={i}
      style={{
        position: 'absolute',
        left: random(`x${i}`) * 720,
        top: random(`y${i}`) * 700,
        width: 3,
        height: 3,
        borderRadius: 3,
        background: 'white',
        opacity: 0.3 + 0.7 * Math.abs(Math.sin(frame / 15 + i)),
      }}
    />
  ));
};

const Sun = () => {
  const frame = useCurrentFrame();
  const top = interpolate(frame, [0, 240], [700, 520]);

  return (
    <div
      style={{
        position: 'absolute',
        left: 180,
        top,
        width: 360,
        height: 360,
        borderRadius: '50%',
        background: 'linear-gradient(#ff4d5e, #c8102e)',
        boxShadow: '0 0 120px 40px rgba(244,42,65,0.45)',
      }}
    />
  );
};

const Skyline = () => {
  const frame = useCurrentFrame();

  return new Array(11).fill(0).map((_, i) => {
    const height = 180 + random(`h${i}`) * 260;

    return (
      <div
        key={i}
        style={{
          position: 'absolute',
          left: i * 68 - 10,
          top: 960 - height,
          width: 60,
          height,
          borderRadius: i % 3 === 0 ? '30px 30px 0 0' : 0,
          background: '#06231f',
          borderTop: '4px solid #2dffb3',
          backgroundImage:
            'repeating-linear-gradient(transparent 0 16px, rgba(120,255,220,0.35) 16px 21px)',
          opacity: 0.8 + 0.2 * Math.sin(frame / 12 + i),
        }}
      />
    );
  });
};

const MetroRail = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame, [20, 210], [-420, 760]);

  return (
    <>
      {[60, 240, 420, 600].map((left) => (
        <div
          key={left}
          style={{
            position: 'absolute',
            left,
            top: 900,
            width: 18,
            height: 70,
            background: '#0d3b36',
          }}
        />
      ))}

      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 892,
          width: 720,
          height: 12,
          background: '#2dffb3',
        }}
      />

      <div
        style={{
          position: 'absolute',
          left: x,
          top: 848,
          width: 380,
          height: 44,
          borderRadius: '10px 36px 4px 4px',
          background: '#e9fbff',
          backgroundImage:
            'repeating-linear-gradient(90deg, transparent 0 14px, #12456b 14px 44px)',
          backgroundSize: '100% 20px',
          backgroundPosition: '0 10px',
          backgroundRepeat: 'no-repeat',
        }}
      />
    </>
  );
};

const River = () => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 960,
        width: 720,
        height: 320,
        overflow: 'hidden',
        background: 'linear-gradient(#0a3550, #020b18)',
      }}
    >
      {new Array(28).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: random(`r${i}`) * 640 + Math.sin(frame / 20 + i) * 40,
            top: i * 11 + 8,
            width: 40 + i * 3,
            height: 3,
            background: i % 4 === 0 ? '#ff5a6a' : '#3fe6d0',
            opacity: 0.55,
          }}
        />
      ))}
    </div>
  );
};

const Drones = () => {
  const frame = useCurrentFrame();

  return [0, 1, 2].map((i) => (
    <div
      key={i}
      style={{
        position: 'absolute',
        left: ((frame * (2 + i) + i * 260) % 860) - 70,
        top: 110 + i * 55 + Math.sin(frame / 10 + i) * 12,
        width: 46,
        height: 10,
        borderRadius: 10,
        background: '#9ff7ff',
        boxShadow: '0 0 20px 6px rgba(80,230,255,0.6)',
      }}
    />
  ));
};

const Title = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const lines = [
    ['এ', 'কেমন', 'হবে'],
    ['ভবিষ্যতের'],
    ['বাংলাদেশ?'],
  ];

  let word = 0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 170,
        width: 720,
        textAlign: 'center',
        fontFamily,
        fontWeight: 700,
        color: 'white',
      }}
    >
      {lines.map((line, row) => (
        <div
          key={row}
          style={{
            fontSize: row === 0 ? 68 : 100,
            lineHeight: 1.45,
          }}
        >
          {line.map((text, index) => {
            const p = spring({
              frame: frame - 20 - word++ * 14,
              fps,
              config: {damping: 14},
            });

            return (
              <span
                key={`${row}-${index}`}
                style={{
                  display: 'inline-block',
                  margin: '0 9px',
                  opacity: p,
                  transform: `translateY(${(1 - p) * 60}px)`,
                  textShadow:
                    '0 0 24px rgba(45,255,179,0.8), 0 4px 10px black',
                }}
              >
                {text}
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export const Video = () => {
  const frame = useCurrentFrame();

  const zoom = interpolate(frame, [0, 240], [1, 1.07]);

  const fade = interpolate(
    frame,
    [0, 20, 225, 239],
    [0, 1, 1, 0],
  );

  return (
    <AbsoluteFill style={{background: 'black'}}>
      <Audio
        src={staticFile('signature-music.mp3')}
        volume={0.2}
      />

      <AbsoluteFill style={{opacity: fade}}>
        <AbsoluteFill style={{transform: `scale(${zoom})`}}>
          <AbsoluteFill
            style={{
              background:
                'linear-gradient(#030720 0%, #101b4d 45%, #0b6b57 75%)',
            }}
          />

          <Stars />
          <Sun />
          <Skyline />
          <MetroRail />
          <River />
          <Drones />
        </AbsoluteFill>

        <Title />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};


import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import '@fontsource/noto-sans-bengali/400.css';
import '@fontsource/noto-sans-bengali/700.css';

const scenes = [
  {
    image: 'scene-01.png',
    title: 'এই বোতলের ভেতরে',
    subtitle: 'আছে একটি আস্ত বাংলাদেশ!',
  },
  {
    image: 'scene-02.png',
    title: 'বিশ্বাস হচ্ছে না?',
    subtitle: 'একটু ভালো করে দেখুন...',
  },
  {
    image: 'scene-03.png',
    title: 'এখানে মানুষ থাকে',
    subtitle: 'চলে তাদের প্রতিদিনের জীবন।',
  },
  {
    image: 'scene-04.png',
    title: 'নদী, নৌকা, ট্রেন',
    subtitle: 'সবকিছুই আছে এই ছোট্ট পৃথিবীতে!',
  },
  {
    image: 'scene-05.png',
    title: 'কিন্তু হঠাৎ...',
    subtitle: 'বাইরের বিশাল এক হাত বোতলটি তুলে নিল!',
  },
  {
    image: 'scene-06.png',
    title: 'একটা প্রশ্ন...',
    subtitle: 'আমাদের পৃথিবীটাও কি কারও বোতলে?',
  },
];

const SCENE_DURATION = 312;
const SCENE_GAP = 288;
const TOTAL_FRAMES = 1800;

const Scene = ({ data, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const duration = SCENE_DURATION;

  const progress = frame / duration;

  const scale = interpolate(
    frame,
    [0, duration],
    [1.04, index % 2 === 0 ? 1.15 : 1.11],
    { extrapolateRight: 'clamp' }
  );

  const moveX = interpolate(
    frame,
    [0, duration],
    [index % 2 === 0 ? -12 : 12, index % 2 === 0 ? 12 : -12],
    { extrapolateRight: 'clamp' }
  );

  const moveY = interpolate(
    frame,
    [0, duration],
    [8, -8],
    { extrapolateRight: 'clamp' }
  );

  const fadeIn = interpolate(
    frame,
    [0, 14],
    [0, 1],
    { extrapolateRight: 'clamp' }
  );

  const fadeOut = interpolate(
    frame,
    [duration - 14, duration],
    [1, 0],
    { extrapolateLeft: 'clamp' }
  );

  const textEntry = spring({
    frame: Math.max(0, frame - 12),
    fps,
    config: {
      damping: 16,
      stiffness: 75,
      mass: 0.8,
    },
  });

  const textY = interpolate(textEntry, [0, 1], [65, 0]);

  return (
    <AbsoluteFill
      style={{
        opacity: Math.min(fadeIn, fadeOut),
        backgroundColor: '#05090a',
        overflow: 'hidden',
      }}
    >
      <Img
        src={staticFile(data.image)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          transform: `scale(${scale}) translate(${moveX}px, ${moveY}px)`,
        }}
      />

      {/* Cinematic lighting and contrast */}
      <AbsoluteFill
        style={{
          background:
            'linear-gradient(180deg, rgba(0,0,0,0.48) 0%, transparent 35%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0.88) 100%)',
        }}
      />

      {/* Soft vignette */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 35%, rgba(0,0,0,0.38) 100%)',
        }}
      />

      {/* Top branding */}
      <div
        style={{
          position: 'absolute',
          top: 65,
          left: 55,
          right: 55,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: 'white',
          fontFamily: 'sans-serif',
          fontSize: 23,
          letterSpacing: 3,
          fontWeight: 700,
          textShadow: '0 3px 12px black',
        }}
      >
        <span>BANGLADESH</span>
        <span>EPISODE 01</span>
      </div>

      {/* Story text */}
      <div
        style={{
          position: 'absolute',
          bottom: 190,
          left: 55,
          right: 55,
          textAlign: 'center',
          transform: `translateY(${textY}px)`,
          opacity: textEntry,
          fontFamily: "'Noto Sans Bengali', sans-serif",
        }}
      >
        <div
          style={{
            color: '#ffffff',
            fontSize: 58,
            lineHeight: 1.45,
            fontWeight: 700,
            textShadow:
              '0 4px 20px rgba(0,0,0,0.95), 0 0 30px rgba(0,0,0,0.6)',
          }}
        >
          {data.title}
        </div>

        <div
          style={{
            marginTop: 18,
            color: '#f4e7bd',
            fontSize: 33,
            lineHeight: 1.5,
            fontWeight: 400,
            textShadow: '0 3px 15px black',
          }}
        >
          {data.subtitle}
        </div>

        {index === 5 && (
          <div
            style={{
              marginTop: 32,
              fontSize: 30,
              color: '#ffffff',
              fontWeight: 700,
              letterSpacing: 1,
            }}
          >
            আরও এমন গল্পের জন্য SUBSCRIBE করুন
          </div>
        )}
      </div>

      {/* Bottom progress indicator */}
      <div
        style={{
          position: 'absolute',
          bottom: 75,
          left: 60,
          right: 60,
          height: 5,
          background: 'rgba(255,255,255,0.25)',
          borderRadius: 10,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${Math.min(100, progress * 100)}%`,
            height: '100%',
            background: '#e7c879',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

export const Video = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: '#05090a' }}>
      <Audio
        src={staticFile('the_silent_meridian.mp3')}
        volume={0.65}
      />

      {scenes.map((scene, index) => (
        <Sequence
          key={scene.image}
          from={index * SCENE_GAP}
          durationInFrames={SCENE_DURATION}
        >
          <Scene data={scene} index={index} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

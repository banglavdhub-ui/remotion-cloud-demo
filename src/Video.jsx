
import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

import '@fontsource/noto-sans-bengali/700.css';

const FONT = 'Noto Sans Bengali';

const scenes = [
  {
    title: '১০০ টাকার নোট!',
    body: 'এর পেছনে লুকিয়ে আছে বাংলাদেশের ইতিহাস!',
    tag: 'THE HIDDEN STORY',
    visual: 'note',
    accent: '#55d8ff',
    bg: 'linear-gradient(145deg,#06152d,#103c61,#061326)',
  },
  {
    title: 'শুরু হয়েছিল ১৯৭২ সালে',
    body: 'বাংলাদেশের প্রথম ১০০ টাকার নোটের যাত্রা শুরু হয় স্বাধীনতার পর।',
    tag: 'THE BEGINNING',
    visual: 'history',
    accent: '#f6c76a',
    bg: 'linear-gradient(145deg,#201407,#493019,#10121b)',
  },
  {
    title: 'নকশা বদলেছে সময়ের সঙ্গে',
    body: 'রং, ছবি আর নিরাপত্তা বৈশিষ্ট্যে এসেছে নানা পরিবর্তন।',
    tag: 'THE EVOLUTION',
    visual: 'layers',
    accent: '#b6a0ff',
    bg: 'linear-gradient(145deg,#160d31,#30235b,#071323)',
  },
  {
    title: 'সামনে ষাট গম্বুজ মসজিদ',
    body: 'বাগেরহাটের ঐতিহাসিক স্থাপত্য পেয়েছে নোটের নকশায় জায়গা।',
    tag: 'OUR HERITAGE',
    visual: 'mosque',
    accent: '#f4d18a',
    bg: 'linear-gradient(145deg,#172b35,#28566a,#081622)',
  },
  {
    title: 'পেছনে সুন্দরবন',
    body: 'বাংলাদেশের অনন্য ম্যানগ্রোভ বনও রয়েছে এই নোটের গল্পে।',
    tag: 'OUR NATURE',
    visual: 'forest',
    accent: '#65e5a5',
    bg: 'linear-gradient(145deg,#031e20,#07513e,#071624)',
  },
  {
    title: 'একটি নোট, অনেক গল্প!',
    body: 'তোমার হাতের টাকাতেও আছে ইতিহাস, ঐতিহ্য আর প্রকৃতি।',
    tag: 'THE END',
    visual: 'final',
    accent: '#ffcc75',
    bg: 'linear-gradient(145deg,#16152e,#34335d,#071323)',
  },
];

const Particles = ({ color }) => {
  const frame = useCurrentFrame();

  return new Array(28).fill(0).map((_, i) => (
    <div
      key={i}
      style={{
        position: 'absolute',
        left: `${(i * 37 + 7) % 100}%`,
        top: `${(i * 61 + frame * (0.1 + (i % 3) * 0.04)) % 100}%`,
        width: i % 4 === 0 ? 5 : 3,
        height: i % 4 === 0 ? 5 : 3,
        borderRadius: '50%',
        background: color,
        opacity: 0.2 + (i % 5) * 0.12,
        boxShadow: `0 0 12px ${color}`,
      }}
    />
  ));
};

const SymbolicNote = ({ accent }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - 8,
    fps,
    config: { damping: 15 },
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: '24%',
        left: '8%',
        width: '84%',
        height: 360,
        borderRadius: 24,
        border: `3px solid ${accent}`,
        background:
          'linear-gradient(120deg,#0b4960,#1681a0 48%,#103b56)',
        boxShadow: `0 0 45px ${accent}55`,
        transform: `perspective(1000px) rotateY(${Math.sin(frame / 35) * 7}deg) scale(${p})`,
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 18,
          border: '2px solid #ffffff55',
          borderRadius: 16,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: 45,
          left: 38,
          color: '#ffffff',
          fontSize: 26,
          letterSpacing: 3,
          fontFamily: 'Arial',
        }}
      >
        BANGLADESH
      </div>
      <div
        style={{
          position: 'absolute',
          left: 38,
          top: 115,
          fontSize: 100,
          color: '#ffffff',
          fontFamily: 'Arial',
          fontWeight: 900,
        }}
      >
        100
      </div>
      <div
        style={{
          position: 'absolute',
          right: 38,
          bottom: 40,
          fontSize: 23,
          color: '#dffaff',
        }}
      >
        ইতিহাস • ঐতিহ্য
      </div>
      <div
        style={{
          position: 'absolute',
          width: 170,
          height: 170,
          borderRadius: '50%',
          right: 45,
          top: 85,
          border: '3px solid #ffffff77',
          background: `radial-gradient(circle,${accent}aa,transparent 70%)`,
        }}
      />
    </div>
  );
};

const HistoryVisual = ({ accent }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'absolute', top: '27%', width: '100%', textAlign: 'center' }}>
      <div
        style={{
          fontSize: 125,
          fontFamily: 'Arial',
          fontWeight: 900,
          color: accent,
          textShadow: `0 0 45px ${accent}77`,
          transform: `scale(${1 + Math.sin(frame / 20) * 0.025})`,
        }}
      >
        1972
      </div>
      <div
        style={{
          margin: '35px auto',
          width: 300,
          height: 4,
          background: accent,
          boxShadow: `0 0 20px ${accent}`,
        }}
      />
      <div style={{ fontSize: 32, color: '#ffffff' }}>
        স্বাধীন বাংলাদেশের প্রথম ব্যাংকনোট
      </div>
    </div>
  );
};

const LayersVisual = ({ accent }) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        top: '26%',
        left: '15%',
        width: '70%',
        height: 400,
      }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: i * 65,
            left: i * 25,
            width: '90%',
            height: 240,
            border: `3px solid ${accent}`,
            borderRadius: 22,
            background: `linear-gradient(135deg,${accent}33,#101a38)`,
            boxShadow: `0 0 28px ${accent}33`,
            transform: `rotate(${(i - 1) * 9}deg) translateY(${Math.sin(frame / 20 + i) * 8}px)`,
          }}
        >
          <div
            style={{
              padding: 30,
              fontSize: 48,
              color: 'white',
              fontFamily: 'Arial',
              fontWeight: 900,
            }}
          >
            {i === 0 ? '1972' : i === 1 ? '2001' : '2025'}
          </div>
        </div>
      ))}
    </div>
  );
};

const MosqueVisual = ({ accent }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'absolute', top: '25%', width: '100%', height: 420 }}>
      <div
        style={{
          position: 'absolute',
          bottom: 65,
          left: '12%',
          width: '76%',
          height: 190,
          background: '#d8c49b',
          borderRadius: '12px 12px 5px 5px',
          boxShadow: `0 0 45px ${accent}55`,
        }}
      />
      {new Array(6).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            bottom: 255,
            left: `${17 + i * 12}%`,
            width: 52,
            height: 100 + (i % 2) * 15,
            borderRadius: '50% 50% 5px 5px',
            background: '#e9d5aa',
            border: '3px solid #9f8154',
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          bottom: 65,
          left: '42%',
          width: 110,
          height: 145,
          background: '#132c38',
          borderRadius: '55px 55px 0 0',
          border: `3px solid ${accent}`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          left: '8%',
          right: '8%',
          height: 3,
          background: accent,
          boxShadow: `0 0 25px ${accent}`,
          opacity: 0.7 + Math.sin(frame / 20) * 0.2,
        }}
      />
    </div>
  );
};

const ForestVisual = ({ accent }) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ position: 'absolute', top: '25%', width: '100%', height: 440 }}>
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: 150,
          background: 'linear-gradient(#147c70,#063a39)',
          borderRadius: '50% 50% 0 0',
        }}
      />
      {new Array(13).fill(0).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            bottom: 100 + (i % 3) * 22,
            left: `${i * 8}%`,
            width: 22 + (i % 4) * 8,
            height: 130 + (i % 5) * 24,
            background: i % 2 ? '#14634a' : '#0a493b',
            borderRadius: '80% 20% 60% 20%',
            transform: `rotate(${Math.sin(frame / 30 + i) * 5}deg)`,
            boxShadow: `0 0 18px ${accent}22`,
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: '30%',
          fontSize: 80,
          color: accent,
          opacity: 0.7,
        }}
      >
        ✦
      </div>
    </div>
  );
};

const Visual = ({ scene }) => {
  if (scene.visual === 'note') return <SymbolicNote accent={scene.accent} />;
  if (scene.visual === 'history') return <HistoryVisual accent={scene.accent} />;
  if (scene.visual === 'layers') return <LayersVisual accent={scene.accent} />;
  if (scene.visual === 'mosque') return <MosqueVisual accent={scene.accent} />;
  if (scene.visual === 'forest') return <ForestVisual accent={scene.accent} />;
  return <SymbolicNote accent={scene.accent} />;
};

const StoryScene = ({ scene, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const intro = spring({
    frame: frame - 8,
    fps,
    config: { damping: 16 },
  });

  const outro = interpolate(frame, [275, 299], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = Math.min(
    interpolate(frame, [0, 18], [0, 1], {
      extrapolateRight: 'clamp',
    }),
    outro
  );

  return (
    <AbsoluteFill
      style={{
        background: scene.bg,
        color: 'white',
        fontFamily: FONT,
        overflow: 'hidden',
        opacity,
      }}
    >
      <Particles color={scene.accent} />

      <div
        style={{
          position: 'absolute',
          top: 85,
          left: 55,
          right: 55,
          display: 'flex',
          justifyContent: 'space-between',
          fontFamily: 'Arial',
          fontSize: 18,
          letterSpacing: 4,
          color: scene.accent,
        }}
      >
        <span>THE HIDDEN BANGLADESH</span>
        <span>0{index + 1}/06</span>
      </div>

      <Visual scene={scene} />

      <div
        style={{
          position: 'absolute',
          bottom: 245,
          left: 55,
          right: 55,
          textAlign: 'center',
          transform: `translateY(${(1 - intro) * 35}px)`,
          opacity: intro,
        }}
      >
        <div
          style={{
            fontSize: 19,
            fontFamily: 'Arial',
            letterSpacing: 5,
            color: scene.accent,
            marginBottom: 24,
          }}
        >
          {scene.tag}
        </div>

        <div
          style={{
            fontSize: 49,
            lineHeight: 1.55,
            fontWeight: 700,
            textShadow: `0 0 25px ${scene.accent}55`,
          }}
        >
          {scene.title}
        </div>

        <div
          style={{
            margin: '24px auto',
            width: 100,
            height: 4,
            borderRadius: 5,
            background: scene.accent,
            boxShadow: `0 0 18px ${scene.accent}`,
          }}
        />

        <div
          style={{
            fontSize: 31,
            lineHeight: 1.8,
            color: '#e6f2ff',
          }}
        >
          {scene.body}
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 95,
          left: 55,
          right: 55,
          height: 4,
          background: '#ffffff25',
          borderRadius: 5,
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${((index * 300 + frame) / 1800) * 100}%`,
            background: scene.accent,
            boxShadow: `0 0 12px ${scene.accent}`,
          }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 48,
          width: '100%',
          textAlign: 'center',
          fontFamily: 'Arial',
          fontSize: 15,
          letterSpacing: 5,
          color: '#ffffff77',
        }}
      >
        A STORY OF BANGLADESH
      </div>
    </AbsoluteFill>
  );
};

export const Video = () => {
  return (
    <AbsoluteFill style={{ background: '#020817' }}>
      <Audio
        src={staticFile('the_silent_meridian.mp3')}
        volume={0.2}
      />

      {scenes.map((scene, index) => (
        <Sequence
          key={scene.tag}
          from={index * 300}
          durationInFrames={300}
        >
          <StoryScene scene={scene} index={index} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

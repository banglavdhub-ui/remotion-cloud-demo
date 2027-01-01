
import React from 'react';
import '@fontsource/noto-sans-bengali/400.css';
import '@fontsource/noto-sans-bengali/700.css';
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
  spring,
} from 'remotion';

const scenes = [
  {title:'সবকিছু শুরু হয়',sub:'একটি ছোট্ট ধারণা থেকে',tag:'01 / THE BEGINNING',type:0},
  {title:'একটি আইডিয়া',sub:'বদলে দিতে পারে পুরো পৃথিবী',tag:'02 / THE IDEA',type:1},
  {title:'ভাবনা থেকে সৃষ্টি',sub:'প্রতিটি স্বপ্নের একটি শুরু আছে',tag:'03 / CREATION',type:2},
  {title:'থেমে থাকার সময় নেই',sub:'এগিয়ে যেতে হবে আরও দ্রুত',tag:'04 / MOMENTUM',type:3},
  {title:'সীমা ভেঙে এগিয়ে যাও',sub:'অসম্ভব শুধু একটি ধারণা',tag:'05 / BREAK LIMITS',type:4},
  {title:'শুরুটা আজই',sub:'তোমার পরবর্তী অধ্যায় এখন শুরু',tag:'06 / YOUR FUTURE',type:5},
];

const clamp = {
  extrapolateLeft:'clamp',
  extrapolateRight:'clamp',
};

const colors = ['#00e5ff','#ffb547','#a78bfa','#00f0a0','#ff5277','#ffffff'];

const ParticleField = ({count=45}) => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{overflow:'hidden',pointerEvents:'none'}}>
      {Array.from({length:count},(_,i)=>{
        const x = (i*137.5)%100;
        const y = (i*71.3-frame*(0.15+(i%4)*0.08))%110;
        const size = 2+(i%4)*2;

        return (
          <div key={i} style={{
            position:'absolute',
            left:`${x}%`,
            top:`${y<0?y+110:y}%`,
            width:size,
            height:size,
            borderRadius:'50%',
            background:i%3===0?'#00e5ff':'#ffffff',
            opacity:0.2+(i%5)*0.1,
            boxShadow:'0 0 12px #00e5ff',
          }}/>
        );
      })}
    </AbsoluteFill>
  );
};

const GridBackground = () => (
  <AbsoluteFill style={{
    backgroundColor:'#070914',
    backgroundImage:`
      linear-gradient(rgba(255,255,255,.045) 1px, transparent 1px),
      linear-gradient(90deg,rgba(255,255,255,.045) 1px, transparent 1px)
    `,
    backgroundSize:'65px 65px',
  }}/>
);

const Orb = ({color='#00e5ff',size=260,top='35%',left='50%'}) => {
  const frame = useCurrentFrame();
  const scale = 1+Math.sin(frame/18)*0.08;

  return (
    <div style={{
      position:'absolute',
      width:size,
      height:size,
      left,
      top,
      transform:`translate(-50%,-50%) scale(${scale})`,
      borderRadius:'50%',
      background:`radial-gradient(circle at 35% 30%,#ffffff55,${color} 25%,#10152e 72%)`,
      boxShadow:`0 0 55px ${color}66, inset -20px -20px 55px #0009`,
    }}/>
  );
};

const Rings = ({color='#00e5ff'}) => {
  const frame = useCurrentFrame();

  return (
    <div style={{
      position:'absolute',
      left:'50%',
      top:'42%',
      width:500,
      height:500,
      transform:`translate(-50%,-50%) rotate(${frame*0.5}deg)`,
    }}>
      {[0,1,2,3,4].map(i=>(
        <div key={i} style={{
          position:'absolute',
          inset:i*42,
          border:`2px solid ${color}`,
          borderRadius:'50%',
          opacity:0.75-i*0.1,
          transform:`rotate(${i*25}deg) scaleY(${0.35+i*0.13})`,
          boxShadow:`0 0 15px ${color}55`,
        }}/>
      ))}
    </div>
  );
};

const Bars = () => {
  const frame = useCurrentFrame();

  return (
    <div style={{
      position:'absolute',
      left:'50%',
      top:'42%',
      transform:'translate(-50%,-50%)',
      display:'flex',
      alignItems:'center',
      gap:10,
      height:320,
    }}>
      {Array.from({length:17},(_,i)=>{
        const h=50+Math.abs(Math.sin(frame/8+i*0.6))*240;

        return (
          <div key={i} style={{
            width:13,
            height:h,
            borderRadius:20,
            background:`linear-gradient(180deg,#00e5ff,#a78bfa)`,
            boxShadow:'0 0 18px #00e5ff77',
          }}/>
        );
      })}
    </div>
  );
};

const Tunnel = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{
      display:'flex',
      justifyContent:'center',
      alignItems:'center',
      overflow:'hidden',
    }}>
      {Array.from({length:12},(_,i)=>{
        const scale = 0.25+((i*0.12+frame*0.012)%1.5);

        return (
          <div key={i} style={{
            position:'absolute',
            width:250,
            height:250,
            border:'3px solid',
            borderColor:i%2?'#00e5ff':'#ff5277',
            borderRadius:30,
            transform:`rotate(${frame*0.5+i*12}deg) scale(${scale})`,
            opacity:0.65,
            boxShadow:'0 0 25px #00e5ff55',
          }}/>
        );
      })}
    </AbsoluteFill>
  );
};

const Visual = ({type}) => {
  const frame = useCurrentFrame();

  if(type===0) return (
    <>
      <Orb color="#00e5ff" size={300}/>
      <Rings/>
    </>
  );

  if(type===1) return (
    <>
      <Orb color="#ffb547" size={190}/>
      <Rings color="#ffb547"/>
      <div style={{
        position:'absolute',
        left:'50%',
        top:'42%',
        transform:'translate(-50%,-50%)',
        fontSize:130,
      }}>✦</div>
    </>
  );

  if(type===2) return <Tunnel/>;

  if(type===3) return (
    <>
      <Bars/>
      <Rings color="#00f0a0"/>
    </>
  );

  if(type===4) return (
    <>
      <Orb color="#ff5277" size={350}/>
      <Tunnel/>
    </>
  );

  return (
    <>
      <Rings color="#ffffff"/>
      <Orb color="#a78bfa" size={230}/>
    </>
  );
};

const Scene = ({data,index}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const entrance = spring({
    frame,
    fps,
    config:{damping:18,stiffness:90},
  });

  const opacity = interpolate(
    frame,[0,18,275,299],
    [0,1,1,0],
    clamp
  );

  const titleY = interpolate(
    entrance,[0,1],[90,0]
  );

  const color=colors[index];

  return (
    <AbsoluteFill style={{
      background:'#070914',
      overflow:'hidden',
      opacity,
    }}>
      <GridBackground/>
      <ParticleField count={55}/>

      <AbsoluteFill style={{
        background:`radial-gradient(ellipse at 50% 40%,${color}18,transparent 65%)`,
      }}/>

      <Visual type={data.type}/>

      <div style={{
        position:'absolute',
        top:65,
        left:45,
        right:45,
        display:'flex',
        justifyContent:'space-between',
        color:'#aebbd0',
        fontSize:21,
        fontWeight:700,
        letterSpacing:2,
      }}>
        <span>MOTION LAB</span>
        <span>{data.tag}</span>
      </div>

      <div style={{
        position:'absolute',
        left:45,
        right:45,
        bottom:300,
        textAlign:'center',
        transform:`translateY(${titleY}px)`,
      }}>
        <div style={{
          color,
          fontSize:65,
          fontWeight:700,
          lineHeight:1.4,
          fontFamily:'Noto Sans Bengali',
          textShadow:`0 0 25px ${color}55`,
        }}>
          {data.title}
        </div>

        <div style={{
          marginTop:25,
          color:'#ffffff',
          fontSize:30,
          fontWeight:400,
          fontFamily:'Noto Sans Bengali',
          opacity:entrance,
        }}>
          {data.sub}
        </div>
      </div>

      <div style={{
        position:'absolute',
        bottom:110,
        left:55,
        right:55,
        height:3,
        background:'#ffffff22',
      }}>
        <div style={{
          width:`${interpolate(frame,[0,299],[0,100],clamp)}%`,
          height:'100%',
          background:color,
          boxShadow:`0 0 12px ${color}`,
        }}/>
      </div>

      <div style={{
        position:'absolute',
        bottom:55,
        width:'100%',
        textAlign:'center',
        color:'#78849c',
        fontSize:17,
        letterSpacing:5,
      }}>
        IDEAS • CREATE • MOVE
      </div>
    </AbsoluteFill>
  );
};

export const Video = () => (
  <AbsoluteFill style={{background:'#070914'}}>
    {scenes.map((scene,index)=>(
      <Sequence
        key={index}
        from={index*300}
        durationInFrames={300}
      >
        <Scene data={scene} index={index}/>
      </Sequence>
    ))}
  </AbsoluteFill>
);


import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from 'remotion';

const SHOT_LENGTH = 100;

const shots = [
  {img:1,title:'একটি রহস্যময় বোতল...',sub:'কিন্তু এর ভেতরে কী আছে?',zoom:1.05},
  {img:1,title:'সাধারণ কোনো বোতল নয় এটি',sub:'এর ভেতরে লুকিয়ে আছে এক পৃথিবী',zoom:1.2},
  {img:2,title:'একটি সম্পূর্ণ বাংলাদেশ!',sub:'নদী, মাঠ আর সবুজ গ্রাম',zoom:1.12},
  {img:2,title:'জীবন্ত এক ছোট্ট গ্রাম',sub:'যেখানে প্রতিদিন চলে জীবন',zoom:1.25},
  {img:3,title:'নদীর বুকে নৌকা চলে',sub:'ছোট্ট নদীতে ছোট্ট এক যাত্রা',zoom:1.15},
  {img:3,title:'পানিতে ঢেউ উঠছে',sub:'চারদিকে এক অদ্ভুত শান্তি',zoom:1.3},
  {img:4,title:'গ্রামের বুক চিরে ট্রেন',sub:'ছুটে চলেছে ছোট্ট রেলগাড়ি',zoom:1.15},
  {img:4,title:'মানুষের ব্যস্ত জীবন',sub:'কেউ কাজ করছে, কেউ হাঁটছে',zoom:1.28},
  {img:5,title:'কিন্তু হঠাৎ...',sub:'বোতলের বাইরে নড়ল কিছু একটা!',zoom:1.12},
  {img:5,title:'এক বিশাল হাত এগিয়ে এলো',sub:'কেউ তুলে নিচ্ছে বোতলটি',zoom:1.3},
  {img:6,title:'ভেতরের মানুষগুলো তাকিয়ে',sub:'তাদের চোখে এক অজানা প্রশ্ন',zoom:1.2},
  {img:6,title:'তারা কি আমাদের দেখতে পাচ্ছে?',sub:'নাকি আমরাই তাদের পৃথিবী?',zoom:1.35},
  {img:2,title:'ক্যামেরা ঢুকে গেল ভেতরে',sub:'আরও গভীরে এক অচেনা জগৎ',zoom:1.45},
  {img:3,title:'নদীর ওপর দিয়ে উড়ে চলা',sub:'এক ক্ষুদ্র পৃথিবীর অসাধারণ দৃশ্য',zoom:1.5},
  {img:4,title:'ট্রেন ছুটছে আপন মনে',sub:'জীবন থেমে থাকে না',zoom:1.35},
  {img:5,title:'কিন্তু রহস্যটা এখানেই',sub:'এই বোতলটি কে তৈরি করেছে?',zoom:1.3},
  {img:6,title:'একটি পৃথিবীর ভেতরে আরেকটি',sub:'ভাবতে পারছো ব্যাপারটা?',zoom:1.4},
  {img:6,title:'আমাদের পৃথিবীটাও কি...',sub:'কারও বোতলের ভেতরে?',zoom:1.5},
];

const clamp = {extrapolateLeft:'clamp',extrapolateRight:'clamp'};

const Boat = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame,[0,100],[-250,1250],clamp);
  const bob = Math.sin(frame/7)*5;

  return (
    <div style={{
      position:'absolute',
      left:x,
      top:'57%',
      transform:`translateY(${bob}px)`,
      zIndex:8,
      fontSize:48,
      filter:'drop-shadow(0 5px 5px #0008)',
    }}>🛶</div>
  );
};

const Train = () => {
  const frame = useCurrentFrame();
  const x = interpolate(frame,[0,100],[-500,1200],clamp);

  return (
    <div style={{
      position:'absolute',
      left:x,
      top:'66%',
      zIndex:8,
      display:'flex',
      gap:3,
      fontSize:43,
      whiteSpace:'nowrap',
      filter:'drop-shadow(0 4px 5px #0008)',
    }}>
      🚂🚃🚃
    </div>
  );
};

const TinyPeople = () => {
  const frame = useCurrentFrame();

  return (
    <>
      {[0,1,2,3,4,5,6,7].map((n)=> {
        const x = (n*13 + frame*0.35)%95;
        const y = 67 + (n%3)*4;
        const walk = Math.sin(frame/3+n)*3;

        return (
          <div key={n} style={{
            position:'absolute',
            left:`${x}%`,
            top:`${y}%`,
            zIndex:7,
            width:7,
            height:18,
            background:n%2 ? '#263c25':'#473024',
            borderRadius:'5px 5px 2px 2px',
            transform:`translateY(${walk}px)`,
            boxShadow:'0 0 4px #0008',
          }}/>
        );
      })}
    </>
  );
};

const Water = () => {
  const frame = useCurrentFrame();

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{
        position:'absolute',
        inset:0,
        width:'100%',
        height:'100%',
        zIndex:6,
        pointerEvents:'none',
      }}
    >
      {[0,1,2,3,4,5].map((n)=>(
        <ellipse
          key={n}
          cx={180+n*135}
          cy={1120+(n%2)*55}
          rx={35+(frame*1.4+n*9)%55}
          ry={5+(n%3)*2}
          fill="none"
          stroke="#c8f5ff"
          strokeWidth="3"
          opacity={0.15+0.12*Math.sin(frame/8+n)}
        />
      ))}
    </svg>
  );
};

const Atmosphere = () => {
  const frame = useCurrentFrame();

  return (
    <>
      <AbsoluteFill style={{
        zIndex:9,
        background:
          'linear-gradient(180deg,rgba(5,10,20,.08),transparent 35%,rgba(0,0,0,.25))',
        pointerEvents:'none',
      }}/>
      <AbsoluteFill style={{
        zIndex:10,
        background:
          `radial-gradient(ellipse at ${45+Math.sin(frame/30)*15}% 35%,rgba(255,221,150,.16),transparent 48%)`,
        pointerEvents:'none',
      }}/>
      {[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17].map((n)=>{
        const x=(n*47+frame*0.7)%1080;
        const y=(n*103-frame*1.5)%1920;
        return (
          <div key={n} style={{
            position:'absolute',
            left:x,
            top:y<0?y+1920:y,
            width:4+(n%3)*2,
            height:4+(n%3)*2,
            borderRadius:'50%',
            background:'#fff1c4',
            opacity:0.35,
            filter:'blur(1px)',
            zIndex:11,
          }}/>
        );
      })}
    </>
  );
};

const Shot = ({shot,index}) => {
  const frame = useCurrentFrame();

  const zoom = interpolate(
    frame,[0,99],[1,shot.zoom],
    clamp
  );

  const pan = Math.sin(frame/40)*25;

  const fade = interpolate(
    frame,[0,10,88,99],
    [0,1,1,0],
    clamp
  );

  const showBoat = [4,5,13].includes(index);
  const showTrain = [6,7,14].includes(index);
  const showPeople = [3,7,10,11,16].includes(index);
  const showWater = [4,5,13].includes(index);

  return (
    <AbsoluteFill style={{backgroundColor:'#07100e',overflow:'hidden'}}>

      <Img
        src={staticFile(`scene-0${shot.img}.png`)}
        style={{
          position:'absolute',
          width:'100%',
          height:'100%',
          objectFit:'cover',
          transform:`scale(${zoom}) translateX(${pan}px)`,
        }}
      />

      <AbsoluteFill style={{
        background:'linear-gradient(180deg,#0005,transparent 45%,#000b)',
        zIndex:2,
      }}/>

      {showWater && <Water/>}
      {showBoat && <Boat/>}
      {showTrain && <Train/>}
      {showPeople && <TinyPeople/>}
      <Atmosphere/>

      <AbsoluteFill style={{
        zIndex:15,
        justifyContent:'flex-end',
        padding:'0 65px 210px',
        opacity:fade,
      }}>
        <div style={{
          color:'#fff',
          fontSize:64,
          fontWeight:900,
          lineHeight:1.25,
          textShadow:'0 4px 18px #000',
          fontFamily:'Noto Sans Bengali',
        }}>
          {shot.title}
        </div>

        <div style={{
          color:'#ffe3a0',
          fontSize:31,
          fontWeight:600,
          marginTop:22,
          textShadow:'0 3px 10px #000',
          fontFamily:'Noto Sans Bengali',
        }}>
          {shot.sub}
        </div>
      </AbsoluteFill>

      <div style={{
        position:'absolute',
        top:65,
        left:55,
        zIndex:20,
        color:'#fff',
        fontSize:25,
        fontWeight:900,
        letterSpacing:3,
      }}>
        BANGLADESH IN A BOTTLE
      </div>

      <div style={{
        position:'absolute',
        bottom:0,
        left:0,
        height:9,
        width:`${(frame/100)*100}%`,
        background:'#f2c66d',
        zIndex:30,
      }}/>
    </AbsoluteFill>
  );
};

export const Video = () => {
  return (
    <AbsoluteFill style={{backgroundColor:'#000'}}>
      <Audio src={staticFile('the_silent_meridian.mp3')}/>

      {shots.map((shot,index)=>(
        <Sequence
          key={index}
          from={index*SHOT_LENGTH}
          durationInFrames={SHOT_LENGTH}
        >
          <Shot shot={shot} index={index}/>
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

import React from 'react';
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, Easing, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {z} from 'zod';
import './look.css';

export const filmSchema = z.object({name: z.string(), handle: z.string()});
type FilmProps = z.infer<typeof filmSchema>;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const glide = Easing.bezier(.22, .86, .22, 1);
const smooth = Easing.bezier(.6, 0, .27, 1);
const arrive = (frame: number, start: number, length: number) => glide(clamp((frame-start)/length));
const travel = (frame: number, start: number, length: number) => smooth(clamp((frame-start)/length));
const lerp = (a: number, b: number, p: number) => a + (b-a)*p;

const Asterisk: React.FC<{pearl?: boolean; left: number; top: number; size: number; angle: number; blur?: number; opacity?: number}> =
({pearl=false, left, top, size, angle, blur=0, opacity=1}) => <Img src={staticFile((pearl?'pearl':'cyan')+'-asterisk.png')} style={{
  position:'absolute', left, top, width:size, height:size, opacity, transform:'rotate('+angle+'deg)',
  filter: pearl ? 'blur('+blur+'px) drop-shadow(0 0 16px #acffffbb)' : 'drop-shadow(9px 17px 9px #224b702d)',
}}/>;

export const BlueWorld: React.FC = () => {
  const f=useCurrentFrame();
  const zoom=1.12+.035*Math.sin(f/124);
  return <AbsoluteFill style={{overflow:'hidden',background:'#113269'}}>
    <Img src={staticFile('blue-field.jpg')} className="field" style={{transform:'translate('+Math.sin(f/168)*60+'px,'+Math.cos(f/189)*21+'px) scale('+zoom+')'}}/>
    <Asterisk pearl left={-430+52*Math.cos(f/115)} top={-273+33*Math.sin(f/113)} size={1045} angle={-15+f*.044} blur={5.3} opacity={.87}/>
    <Asterisk pearl left={1450+35*Math.sin(f/104)} top={626+25*Math.cos(f/103)} size={775} angle={17-f*.067} blur={2.8} opacity={.9}/>
    <div className="vignette"/>
  </AbsoluteFill>;
};

export const Cursor: React.FC<{x:number;y:number;size?:number;angle?:number;press?:number}> = ({x,y,size=98,angle=0,press=0}) =>
  <svg width={size} height={size*1.13} viewBox="0 0 107 119" style={{position:'absolute',left:x,top:y,overflow:'visible',transformOrigin:'13% 8%',transform:'rotate('+angle+'deg) scale('+(1-.13*press)+')',filter:'drop-shadow(0px 9px 7px #00205e31)'}}>
    <defs>
      <linearGradient id="tip" x1=".05" y1="0" x2=".83" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#c7ffff"/><stop offset=".21" stopColor="#4cf9f1"/><stop offset=".57" stopColor="#00aeff"/><stop offset=".83" stopColor="#1768ef"/><stop offset="1" stopColor="#153abb"/></linearGradient>
      <linearGradient id="ridge" x2=".6" y2="1"><stop stopColor="#efffff" stopOpacity=".91"/><stop offset="1" stopColor="#c6ffff" stopOpacity=".025"/></linearGradient>
    </defs>
    <path d="M7 12 Q4 2 15 6 L97 46 Q106 51 98 58 L67 74 L45 108 Q41 116 35 105 Z" fill="url(#tip)" stroke="#78e9ff" strokeWidth="1.3"/>
    <path d="M10 8 L66 71 L42 107 Q40 112 37 103Z" fill="#315bd8" opacity=".25"/>
    <path d="M12 8 L96 48 Q101 51 96 54 L66 69Z" fill="url(#ridge)"/>
  </svg>;

export const Intro: React.FC<{name:string;roles?:string[];opening?:string[]}> = ({name,roles,opening}) => {
  const f=useCurrentFrame();
  const firstOut=travel(f,58,15);
  const grow=arrive(f,63,18);
  const roleChange=travel(f,112,14);
  const question=travel(f,159,16);
  const portal=travel(f,201,24);
  const words=opening ?? ['Halo,','gue',name+'.'];
  const click=clamp((f-196)/16);
  const cx=lerp(1510,1220,arrive(f,5,44))-83*arrive(f,54,13)+177*arrive(f,81,24)-110*arrive(f,130,21)+33*Math.sin(f/14);
  const cy=685-108*arrive(f,7,43)+23*Math.sin(f/16);
  const width=lerp(580,712,roleChange)+118*question;
  return <AbsoluteFill style={{overflow:'hidden',opacity:1-travel(f,218,8)}}>
    <div className="milk"/>
    <Asterisk left={-409+Math.sin(f/80)*32} top={-462+f*.13} size={920} angle={22+f*.10}/>
    <Asterisk left={1575-22*Math.sin(f/90)} top={760-f*.14} size={635} angle={-13-f*.16}/>
    {f<75 && <div className="center" style={{opacity:1-firstOut,transform:'translateY('+(-48*firstOut)+'px) scale('+(1+.045*firstOut)+')'}}>
      <div className="intro-type">{words.map((w,i)=>{const p=i===0?1:arrive(f,8*i,24);return <span key={i} style={{opacity:p,display:'inline-block',maxWidth:i===0?undefined:(i===1?(opening?325:218):530)*p,overflow:'hidden',marginLeft:i===0?0:22*p,transform:'translateY('+((1-p)*52)+'px) rotate('+((1-p)*4)+'deg)',fontWeight:i===2?770:480}}>{w}</span>})}</div>
    </div>}
    {f>=60 && <div className="center" style={{opacity:(1-portal)*grow}}>
      <div className="glass-badge intro-badge" style={{width,height:148,transform:'perspective(1200px) translateY('+((1-grow)*58)+'px) rotateX('+((1-grow)*-28)+'deg) scale('+(0.82+.18*grow)+')'}}>
        {(roles ?? ['Video editor','Motion designer','Yang gue bikin?']).map((v,i)=>{
          const n=i===0?0:i===1?roleChange:question;
          const op=i===0?1-roleChange:i===1?roleChange*(1-question):question;
          const y=i===0?-90*roleChange:90*(1-n)-(i===1?90*question:0);
          return <div className="badge-copy" key={v} style={{opacity:op,transform:'translateY('+y+'px)'}}>{v}</div>;
        })}
      </div>
    </div>}
    {click>0 && click<1 && <div style={{position:'absolute',left:cx+97-48,top:cy-48,width:96,height:96,borderRadius:'50%',border:'3px solid #29a9de',opacity:(1-click)*.75,transform:'scale('+(.2+1.8*click)+')'}}/>}
    {f>9 && <div style={{opacity:arrive(f,9,12)*(1-portal)}}><Cursor x={cx+97*arrive(f,101,20)} y={cy} angle={-7+Math.sin(f/17)*10} press={Math.sin(Math.PI*clamp((f-195)/12))}/></div>}
    {f>=201 && <div className="portal" style={{width:lerp(170,3000,portal),height:lerp(110,1900,portal),borderRadius:lerp(46,360,portal),opacity:arrive(f,201,7),transform:'translate(-50%,-50%) rotate('+(-12+15*portal)+'deg)'}}/>}
  </AbsoluteFill>;
};

const Icon: React.FC<{kind:number}> = ({kind}) => <svg width="56" height="56" viewBox="0 0 56 56" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.6">
  {kind===0?<><rect x="5" y="11" width="45" height="34" rx="7"/><path d="m22 20 13 8-13 8Z" fill="currentColor" strokeWidth="1"/></>:
   kind===1?<><path d="m7 35 11-20 12 25 11-21 7 9"/><circle cx="7" cy="35" r="3" fill="currentColor"/><circle cx="48" cy="28" r="3" fill="currentColor"/></>:
   <><path d="M7 33v-9m8 18V14m8 23V20m9 27V9m9 27V20m8 12v-7"/></>}
</svg>;

export const Skills: React.FC<{labels?:string[];portfolio?:boolean}> = ({labels,portfolio}) => {
  const f=useCurrentFrame();
  const lift=arrive(f,0,28);
  const swap=travel(f,139,20);
  const leave=travel(f,225,22);
  return <div className="center" style={{opacity:lift*(1-leave),transform:'perspective(1800px) translateY('+((1-lift)*195-leave*66)+'px) rotateX('+((1-lift)*22)+'deg) scale('+(1+.18*leave)+')'}}>
    <div className="panel skill-panel" style={{width:lerp(836,944,swap),height:lerp(632,474,swap),transform:'rotateY('+((1-lift)*-8+Math.sin(f/55)*1.9)+'deg)'}}>
      {swap<1 && <div className="skill-content" style={{opacity:1-swap,transform:'translateY('+(-50*swap)+'px)'}}>
        <div className="eyebrow"><i/>YANG GUE KERJAIN</div>
        {(labels ?? ['Video editing','Motion graphics','Cut sesuai beat']).map((v,i)=>{
          const p=arrive(f,[34,64,94][i],23);
          return <div key={v} className="skill-row" style={{opacity:p,transform:'translateY('+((1-p)*77)+'px) scale('+(0.94+.06*p)+')'}}>
            <Icon kind={i}/><span>{v}</span>
            <span className="row-dot"/>
          </div>
        })}
      </div>}
      {swap>0 && <div className="selection-text" style={{opacity:swap,transform:'translateY('+((1-swap)*78)+'px)'}}>
        <div className="eyebrow"><i/>{portfolio?"PORTOFOLIO":"SHOWREEL"}</div>
        <div>Ini beberapa<br/><b>{portfolio?"karya gue.":"editan gue."}</b></div>
      </div>}
    </div>
  </div>;
};

const clips=[
  {file:'everything-u-are.mp4',title:'Everything U Are',artist:'Hindia',start:452},
  {file:'nina.mp4',title:'Nina',artist:'.Feast',start:572},
  {file:'satu-hari-lagi.mp4',title:'Satu Hari Lagi',artist:'Hindia',start:693},
];
const ProjectClip: React.FC<{index:number;duration:number}> = ({index,duration}) => {
  const f=useCurrentFrame();
  const clip=clips[index];
  const enter=arrive(f,0,index===0?19:13);
  const end=travel(f,duration-11,11);
  const progress=clamp(f/duration);
  return <div className="center">
    <div className="panel player" style={{transform:'perspective(1800px) translateY('+((1-enter)*100-end*18)+'px) rotateY('+((1-enter)*(index%2===0?8:-8)+end*3)+'deg) scale('+(.92+.08*enter-.035*end)+')',opacity:.6+.4*enter}}>
      <div className="player-header"><div className="eyebrow"><i/>EDITAN PILIHAN</div><div className="counter">0{index+1} &nbsp;/&nbsp; 03</div></div>
      <div className="viewport">
        <OffthreadVideo muted src={staticFile(clip.file)} style={{width:'100%',height:'100%',objectFit:'contain'}}/>
        <div className="glass-flash" style={{opacity:(1-enter)*.55}}/>
      </div>
      <div className="player-footer">
        <div><b>{clip.title}</b><span>{clip.artist}</span></div>
        <div className="ticks">{[0,1,2].map(i=><div key={i}><i style={{transform:'scaleX('+(i<index?1:i===index?progress:0)+')'}}/></div>)}</div>
      </div>
    </div>
  </div>;
};

export const EndCard: React.FC<{handle:string}> = ({handle}) => {
  const f=useCurrentFrame();
  const p=arrive(f,0,23);
  const reveal=arrive(f,10,21);
  return <div className="center" style={{opacity:p}}>
    <div className="end-content" style={{transform:'translateY('+((1-p)*65)+'px) scale('+(.92+.08*p)+')'}}>
      <div className="glass-badge end-badge">Mau bikin sesuatu <b>bareng?</b></div>
      <div className="handle" style={{opacity:reveal,transform:'translateY('+((1-reveal)*22)+'px)'}}>Instagram <strong>{handle}</strong></div>
    </div>
    <Cursor x={lerp(1485,1355,reveal)+9*Math.sin(f/15)} y={lerp(760,559,reveal)+6*Math.sin(f/20)} angle={-11+9*(1-p)} size={103}/>
  </div>;
};

export const FontReady: React.FC = () => {
  const [handle]=React.useState(()=>delayRender('Loading portfolio font'));
  React.useEffect(()=>{
    Promise.all([document.fonts.load('480 80px Jakarta'),document.fonts.load('770 80px Jakarta')])
      .then(()=>continueRender(handle)).catch(cancelRender);
  },[handle]);
  return null;
};

export const Film: React.FC<FilmProps> = ({name,handle}) =>
  <AbsoluteFill className="film"><FontReady/>
    <BlueWorld/>
    <Sequence name="Perkenalan dan profesi" durationInFrames={226}><Intro name={name}/></Sequence>
    <Sequence name="Kartu keahlian dan pengantar karya" from={207} durationInFrames={247}><Skills/></Sequence>
    {clips.map((clip,i)=>{
      const duration=(clips[i+1]?.start ?? 813)-clip.start;
      return <Sequence name={clip.title} key={clip.file} from={clip.start} durationInFrames={duration}><ProjectClip index={i} duration={duration}/></Sequence>;
    })}
    <Sequence name="Kontak" from={813} durationInFrames={87}><EndCard handle={handle}/></Sequence>
    <Audio src={staticFile('music.mp3')} volume={(f)=>.83*Math.min(1,(f+1)/2)*clamp((900-f)/24)}/>
    <Audio src={staticFile('interface.wav')} volume={.88}/>
  </AbsoluteFill>;


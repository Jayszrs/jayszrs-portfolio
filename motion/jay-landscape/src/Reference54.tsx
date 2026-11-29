import React from 'react';
import {AbsoluteFill,Audio,Img,OffthreadVideo,Sequence,staticFile,useCurrentFrame,Easing} from 'remotion';
import {BlueWorld,Intro,Skills,EndCard,FontReady,Cursor} from './Composition';
import './reference54.css';

const clamp=(v:number)=>Math.min(1,Math.max(0,v));
const pop=(f:number,start=0,d=24)=>Easing.bezier(.2,.86,.23,1)(clamp((f-start)/d));
const move=(f:number,start:number,d=18)=>Easing.bezier(.65,0,.25,1)(clamp((f-start)/d));
const image=(key:string,style:React.CSSProperties={})=><Img src={staticFile('projects/'+key+'.webp')} style={style}/>;
const cards=[
 {from:452,to:633,name:'Website',title:'Fazma Stone',subtitle:'Gue bikin website company profile dengan katalog produk.'},
 {from:633,to:814,name:'UI & UX',title:'BisKita TransPatriot',subtitle:'Gue merancang tampilan aplikasi rute dan jadwal bus.'},
 {from:814,to:995,name:'Aplikasi web',title:'Sistem kasir restoran',subtitle:'Proyek POS dengan menu, transaksi, struk, dan rekap.'},
 {from:995,to:1176,name:'Desain poster',title:'INSYFEST & WINACTION',subtitle:'Karya kompetisi poster. INSYFEST meraih juara tiga.'},
 {from:1176,to:1357,name:'Video editing',title:'Editan musik & tipografi',subtitle:'Gue mengolah footage, teks, dan ritme untuk TikTok.'},
 {from:1357,to:1507,name:'Portofolio web',title:'jayszrs.my.id',subtitle:'Karya, studi kasus, dan dokumentasi proyek gue.'},
];
function MediaSwap({first,second,at=81}:{first:string;second:string;at?:number}){
 const f=useCurrentFrame();const q=move(f,at,20);
 return <div className="project-swap">
  {image(first,{transform:'translateX('+(-q*110)+'px) scale('+(1+.035*f/180)+')',opacity:1-q})}
  {image(second,{position:'absolute',inset:0,transform:'translateX('+((1-q)*1050)+'px) scale('+(1.05-.05*q)+')'})}
  {q>0&&q<1&&<div className="project-sheen" style={{left:(q*1160-80)+'px'}}/>}
 </div>;
}
function ClickCursor({x=800,y=448,at=81}:{x?:number;y?:number;at?:number}){
 const f=useCurrentFrame();const p=pop(f,at-25,22);const click=clamp((f-at)/13);
 return <div className="neutral-cursor" style={{opacity:pop(f,at-28,8)*(1-pop(f,at+23,12))}}>
  {click>0&&click<1&&<div className="project-click-ring" style={{left:x-38,top:y-38,opacity:1-click,transform:'scale('+(.2+1.6*click)+')'}}/>}
  <Cursor x={x+130*(1-p)} y={y+60*(1-p)} size={72} angle={-9} press={Math.sin(click*Math.PI)}/>
 </div>
}
function Showcase({index}:{index:number}){
 const f=useCurrentFrame();const card=cards[index];const p=pop(f,0,21);const finish=move(f,card.to-card.from-10,20);
 const q=move(f,81,20);const direction=index%2?-1:1;
 const posters=index===3;const video=index===4;
 return <div className="center">
  <div className="panel reference-showcase" style={{opacity:p*(1-finish),filter:'blur('+((1-p)*6+finish*5)+'px)',transform:'perspective(1600px) translateX('+((1-p)*170*direction-finish*280*direction)+'px) translateY('+((1-p)*75)+'px) rotateY('+((1-p)*-18*direction+finish*13*direction+1.5*Math.sin(f/53))+'deg) scale('+(.86+.14*p+.075*finish)+')'}}>
   <div className="reference-caption"><div className="eyebrow"><i/>{card.name.toUpperCase()}</div><div className="counter">0{index+1} / 06</div></div>
   <div className="reference-screen">
    {index===0 && <><MediaSwap first="catalog" second="stone"/><div className="ref-address">batualamsupplier.com</div><ClickCursor/></>}
    {index===1 && <div className="ref-phones">{['app-home','app-route'].map((key,i)=><div key={key} style={{transform:'perspective(1100px) translateX('+((1-pop(f,i*8))*180*(i?1:-1)+q*(i?-18:18))+'px) translateY('+(Math.sin(f/32+i)*9)+'px) rotate('+(i?6:-6)+'deg) rotateY('+((i?10:-10)+(i?0:(q<.5?q*180:q*180-180)))+'deg)'}}>{image(i===0&&q>.5?'app-start':key,{height:'100%',width:'100%',objectFit:'fill'})}</div>)}<ClickCursor x={365} y={400}/></div>}
    {index===2 && <><MediaSwap first="pos-admin" second="pos-cashier"/><div style={{position:"absolute",inset:0,clipPath:"inset("+(100*(1-move(f,137,17)))+"% 0 0 0)"}}>{image("pos-report",{width:"100%",height:"100%",objectFit:"cover",objectPosition:"top"})}</div><ClickCursor x={785} y={388}/></>}
    {posters && <div className="ref-visual">
      {['poster1','poster0'].map((key,i)=><div className="project-poster" key={key} style={{opacity:i?q:1-q,transform:'perspective(1500px) translateX('+(i?(1-q)*560:-q*560)+'px) rotateY('+(i?(1-q)*-48:q*48)+'deg) rotate('+(i?-3:3)+'deg) scale('+(1+.018*Math.sin(f/20))+')'}}>{image(key,{height:'100%',width:'100%',objectFit:'contain'})}</div>)}
      <div className="project-award" style={{opacity:1-q}}>INSYFEST 2024 · Juara 3</div><ClickCursor x={789} y={460}/>
    </div>}
    {video && <div className="ref-edit">{['everything-u-are.mp4','nina.mp4','satu-hari-lagi.mp4'].map((file,i)=><Sequence key={file} from={i*60} durationInFrames={60} layout="none"><Clip file={file}/></Sequence>)}</div>}
    {index===5 && <div className="ref-sites">{image('projects',{height:'100%',width:'100%',objectFit:'cover',objectPosition:'top',transform:'scale('+(1+.11*move(f,25,80))+') translateX('+(-20*move(f,25,80))+'px)'})}<div className="project-links">{['Proyek','Dokumentasi','Kontak'].map((item,i)=><span key={item} style={{opacity:pop(f,18+i*17),transform:'translateY('+((1-pop(f,18+i*17))*30)+'px)'}}>{item} ↗</span>)}</div><ClickCursor x={798} y={465} at={81}/></div>}
    <div className="project-bottom-glint" style={{transform:'translateX('+(-1100+2200*move(f,24,115))+'px)'}}/>
   </div>
   <div className="reference-footer"><b>{card.title}</b><span>{card.subtitle}</span></div>
  </div>
 </div>;
}
function Clip({file}:{file:string}){
 const f=useCurrentFrame();const p=pop(f,0,12);
 return <div style={{position:'absolute',inset:0,transform:'scale('+(1.10-.1*p)+') translateX('+((1-p)*70)+'px)',filter:'blur('+((1-p)*5)+'px)'}}><OffthreadVideo muted src={staticFile(file)} style={{width:'100%',height:'100%',objectFit:'contain'}}/></div>;
}
export function Reference54(){
 return <AbsoluteFill className="film ref54"><FontReady/>
  <AbsoluteFill className="reference-world"><BlueWorld/></AbsoluteFill>
  <Sequence durationInFrames={226} name="Karya gue"><AbsoluteFill className="reference-neutral"><Intro name="" opening={['Ini','karya','gue.']} roles={['Website & aplikasi','UI & desain visual','Lihat hasilnya.']}/></AbsoluteFill></Sequence>
  <Sequence from={207} durationInFrames={247} name="Jenis karya"><AbsoluteFill className="reference-neutral"><Skills portfolio labels={['Website & aplikasi','UI & desain poster','Video editing']}/></AbsoluteFill></Sequence>
  {cards.map((card,index)=><Sequence name={card.title} key={card.name} from={card.from-9} durationInFrames={card.to-card.from+18}><Showcase index={index}/></Sequence>)}
  <Sequence from={1507} durationInFrames={113} name="Kontak"><AbsoluteFill className="reference-neutral"><EndCard handle="@jayszrs"/></AbsoluteFill></Sequence>
  <Audio src={staticFile('tour/projects54.m4a')}/>
 </AbsoluteFill>;
}


import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, cancelRender, continueRender, delayRender, Easing, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import './tour.css';

const beats = [0,151,362,572,753,964,1145,1326,1507,1620];
const clamp = (n: number) => Math.min(1,Math.max(0,n));
const ease = Easing.bezier(.17,.83,.22,1);
const smooth = Easing.bezier(.62,.03,.28,1);
const enter = (f:number,at=0,length=23) => ease(clamp((f-at)/length));
const slide = (f:number,at:number,length:number) => smooth(clamp((f-at)/length));
const asset = (key:string) => staticFile('tour/'+key+'.webp');
const pic = (key:string,style:React.CSSProperties,className?:string) => <Img src={asset(key)} style={style} className={className}/>;

function Title({lines,at=0,italic=-1,size=104}:{lines:string[];at?:number;italic?:number;size?:number}){
 const f=useCurrentFrame();
 return <div className="tour-title" style={{fontSize:size}}>{lines.map((line,i)=>{
  const p=enter(f,at+i*4,20);
  return <div key={line} style={{overflow:'hidden',paddingBottom:7,marginBottom:-7}}>
   <div className={i===italic?'tour-serif':''} style={{transform:'translateY('+((1-p)*115)+'%)'}}>{line}</div>
  </div>;
 })}</div>;
}
function Kicker({children}:{children:React.ReactNode}){return <div className="tour-kicker"><span/>{children}</div>;}
function Copy({children,at=14}:{children:React.ReactNode;at?:number}){
 const f=useCurrentFrame();const p=enter(f,at,20);
 return <p className="tour-copy" style={{opacity:p,transform:'translateY('+((1-p)*18)+'px)'}}>{children}</p>
}
function Mark({style={}}:{style?:React.CSSProperties}){
 const f=useCurrentFrame();
 return pic('fold',{position:'absolute',width:800,transform:'rotate('+(-8+f*.062)+'deg)',...style});
}
function Pointer({x,y,click=0}:{x:number;y:number;click?:number}){
 return <div style={{position:'absolute',left:x,top:y,transform:'scale('+(1-.14*Math.sin(Math.PI*clamp(click)))+')',transformOrigin:'0 0'}}>
  {click>0 && click<1 && <div style={{position:'absolute',left:-44,top:-44,width:88,height:88,borderRadius:'100%',border:'3px solid #888',opacity:1-click,transform:'scale('+(.15+1.25*click)+')'}}/>}
  <svg width="51" height="59" viewBox="0 0 46 57" style={{filter:'drop-shadow(1px 4px 3px #0005)'}}><path d="M3 3 41 29 24 32 16 51Z" fill="#151515" stroke="white" strokeWidth="3" strokeLinejoin="round"/></svg>
 </div>
}
function Browser({image,domain,style,children}:{image:string;domain:string;style:React.CSSProperties;children?:React.ReactNode}){
 return <div className="tour-browser" style={style}>
  <div className="tour-browser-bar"><div className="tour-window-dots"><i/><i/><i/></div><span>{domain}</span></div>
  <div className="tour-browser-view">{pic(image,{width:'100%',height:'100%',objectFit:'cover',objectPosition:'center top'})}{children}</div>
 </div>
}
function Identity(){
 const f=useCurrentFrame();const p=enter(f+15,0,32);const camera=slide(f,99,47);
 return <AbsoluteFill className="tour-dark">
  <div className="tour-halo"/>
  <Mark style={{left:874+22*camera,top:153-13*camera,width:1055}}/>
  {pic('portrait',{position:'absolute',height:882+35*camera,right:210+(1-p)*40,bottom:-82+(p-1)*130,filter:'drop-shadow(3px 0 2px #0004)'})}
  <div className="tour-intro-title">
    <Kicker>JAY SZRS &nbsp; / &nbsp; PORTOFOLIO</Kicker>
    <div className="tour-title" style={{fontSize:116,marginTop:42}}>Jaelani</div>
    <Title lines={['Surya Saputra.']} italic={0} size={108} at={4}/>
    <Copy at={19}>Gue bikin website, merancang antarmuka, dan bekerja di infrastruktur IT.</Copy>
  </div>
  {camera>0 && <Browser image="home" domain="jayszrs.my.id" style={{right:80,top:170,width:940,opacity:camera,transform:'perspective(1700px) translateY('+((1-camera)*155)+'px) rotateY(-8deg) rotateZ(2deg)'}}/>}
  <div className="tour-baseline"><span>JAKARTA &amp; BEKASI</span><span>JAYSZRS.MY.ID</span></div>
 </AbsoluteFill>
}
function Websites(){
 const f=useCurrentFrame();const p=enter(f,0,26);const detail=slide(f,107,22);
 return <AbsoluteFill className="tour-light">
  <div className="tour-left"><Kicker>PROYEK &nbsp; / &nbsp; WEB DEVELOPMENT</Kicker><Title lines={['Fazma','Stone.']} italic={1} size={116}/><Copy>Gue bikin katalog batu alam. Dari foto produk, pelanggan bisa langsung minta penawaran.</Copy></div>
  <Browser image="catalog" domain="batualamsupplier.com / katalog" style={{width:1080,right:-25,top:195,transform:'perspective(1700px) translateX('+((1-p)*145)+'px) rotateY('+(-8+4*p)+'deg) rotateZ(-2.5deg)'}}>
    {pic('stone',{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',clipPath:'inset(0 '+(100*(1-detail))+'% 0 0)'})}
    <Pointer x={535-237*enter(f,35,62)} y={390+65*enter(f,35,62)} click={clamp((f-107)/16)}/>
  </Browser>
 </AbsoluteFill>
}
function App(){
 const f=useCurrentFrame();const p=enter(f,0,27);const change=slide(f,95,28);
 return <AbsoluteFill className="tour-dark">
  <div className="tour-halo"/><svg className="tour-lines" viewBox="0 0 1920 1080"><g stroke="#757575" strokeWidth="1" fill="none">{[0,1,2,3,4,5].map(i=><path key={i} d={'M -50 '+(717+i*22)+' C 490 1020, 936 '+(230+i*30)+', 1280 '+(578+i*17)+' S 1720 925, 1980 420'} strokeDasharray="2400" strokeDashoffset={2400*(1-p)}/>)}</g></svg>
  <div className="tour-left"><Kicker>PROYEK &nbsp; / &nbsp; UI &amp; UX</Kicker><Title lines={['BisKita','TransPatriot.']} italic={1} size={89}/><Copy>Desain aplikasi untuk cek rute dan jadwal bus di Bekasi.</Copy></div>
  <div className="tour-phone" style={{right:130+20*change,top:174,transform:'perspective(1300px) rotateY(-9deg) rotate(8deg) translateY('+((1-p)*145-15*change)+'px)'}}>{pic('app-route',{})}</div>
  <div className="tour-phone" style={{right:505-22*change,top:235,transform:'perspective(1300px) rotateY(9deg) rotate(-7deg) translateY('+((1-p)*230+8*change)+'px)'}}>{pic('app-home',{})}</div>
 </AbsoluteFill>
}
function Journey(){
 const f=useCurrentFrame();const p=enter(f,0,32);const second=enter(f,60,25);
 return <AbsoluteFill className="tour-light">
  <div className="tour-photo-field"><div className="tour-photo-ring"/>{pic('etiqa',{height:830,position:'absolute',bottom:-45,left:118,transform:'translateY('+((1-p)*105)+'px)'})}</div>
  <div style={{position:'absolute',left:915,top:190,width:930}}>
   <Kicker>TENTANG &nbsp; / &nbsp; PENDIDIKAN &amp; PENGALAMAN</Kicker>
   <Title lines={['Dari kampus','ke dunia IT.']} italic={1} size={96}/>
   <div className="tour-timeline"><div><small>PENDIDIKAN</small><b>Teknik Informatika</b><span>Universitas Bani Saleh</span></div>
   <div style={{opacity:second,transform:'translateX('+((1-second)*48)+'px)'}}><small>PENGALAMAN MAGANG</small><b>IT Infrastructure &amp; IT Support</b><span>Asuransi Etiqa Internasional Indonesia</span></div></div>
  </div>
 </AbsoluteFill>
}
function Workflow(){
 const f=useCurrentFrame();const p=enter(f,0,26);const items=[['01','Pengembangan web','React  /  Next.js  /  Node.js'],['02','Sistem operasi','Linux  /  Windows'],['03','Desain & editing','Figma  /  Premiere Pro  /  DaVinci Resolve']];
 const row=Math.min(2,Math.floor(Math.max(0,f-30)/37));
 return <AbsoluteFill className="tour-dark"><div className="tour-halo"/>
  <div className="tour-left" style={{width:690}}><Kicker>KEAHLIAN</Kicker><Title lines={['Perangkat','yang gue pakai.']} italic={1} size={87}/><Copy>Buka tiap alat di halaman Keahlian untuk lihat cara gue memakainya.</Copy></div>
  <div className="tour-index" style={{transform:'translateX('+((1-p)*104)+'px)'}}>
    {items.map(([n,title,tools],i)=>{const q=enter(f,i*15,22);return <div key={n} className={'tour-index-row '+(row===i?'chosen':'')} style={{opacity:q,transform:'translateY('+((1-q)*28)+'px)'}}><small>{n}</small><div><b>{title}</b><span>{tools}</span></div><em>↗</em></div>})}
  </div>
  {f>=125 && <Browser image="skills" domain="jayszrs.my.id / keahlian" style={{right:68,top:235,width:942,opacity:enter(f,125,20),transform:'perspective(1500px) rotateY(-5deg) translateY('+((1-enter(f,125,20))*115)+'px)'}}/>}
 </AbsoluteFill>
}
function Credentials(){
 const f=useCurrentFrame();const p=enter(f,0,27);const camera=slide(f,62,88);
 return <AbsoluteFill className="tour-light">
  <div className="tour-left"><Kicker>PENCAPAIAN &nbsp; / &nbsp; SERTIFIKAT</Kicker><Title lines={['Belajar','jaringan.']} italic={1} size={107}/><Copy>Sertifikat CCNA: Introduction to Networks dari Cisco bisa lu buka di halaman Pencapaian.</Copy></div>
  <div className="tour-document" style={{transform:'perspective(1600px) translateX('+((1-p)*160)+'px) rotateY('+(-13+6*camera)+'deg) rotateZ('+(-4+2*camera)+'deg) scale('+(1+.032*camera)+')'}}>{pic('certificate',{width:'100%',display:'block'})}</div>
 </AbsoluteFill>
}
function Visual(){
 const f=useCurrentFrame();const second=slide(f,86,21);
 return <AbsoluteFill className="tour-dark">
  <div className="tour-halo"/>
  <div className="tour-left"><Kicker>KARYA VISUAL</Kicker><Title lines={['Poster','dan video.']} italic={1} size={108}/>
   <Copy>Poster INSYFEST ini meraih juara tiga. Editan TikTok gue juga bisa diputar di beranda.</Copy></div>
  <div style={{position:'absolute',right:174,top:125,width:612,height:827,opacity:1-second,transform:'perspective(1500px) rotateY(-9deg) rotateZ('+(3-f*.018)+'deg) translateX('+(-120*second)+'px)'}}>{pic('poster',{width:'100%',height:'100%',objectFit:'contain',filter:'drop-shadow(0px 12px 24px #0008)'})}</div>
  {f>=85 && <div className="tour-clip" style={{opacity:second,transform:'perspective(1600px) translateX('+((1-second)*150)+'px) rotateY('+(-6+second*6)+'deg)'}}><Sequence from={85} layout="none"><OffthreadVideo muted src={staticFile('everything-u-are.mp4')} style={{width:'100%',height:'100%',objectFit:'cover',filter:'grayscale(1)'}}/></Sequence><span>EVERYTHING U ARE &nbsp; / &nbsp; EDIT @JAYSZRSS</span></div>}
 </AbsoluteFill>
}
function Services(){
 const f=useCurrentFrame();const p=enter(f,0,22);
 return <AbsoluteFill className="tour-light">
  <div className="tour-services-heading"><Kicker>LAYANAN &nbsp; / &nbsp; JAKARTA &amp; BEKASI</Kicker><Title lines={['Bisa bantu apa?']} italic={0} size={112}/></div>
  <div className="tour-service-pair">
   <div style={{opacity:p}}><small>01 &nbsp; / &nbsp; WEB</small><b>Pembuatan website</b><p>Landing page, company profile,<br/>dan aplikasi web.</p></div>
   <div style={{opacity:enter(f,26,24)}}><small>02 &nbsp; / &nbsp; IT</small><b>Jaringan &amp; IT support</b><p>Konfigurasi jaringan serta penanganan<br/>masalah LAN dan Wi-Fi.</p></div>
  </div>
  <div className="tour-baseline"><span>HALAMAN LAYANAN</span><span>JAYSZRS.MY.ID</span></div>
 </AbsoluteFill>
}
function Close(){
 const f=useCurrentFrame();const p=enter(f,0,16);
 return <AbsoluteFill className="tour-dark"><div className="tour-halo"/>
  <Mark style={{left:1120,top:-220,width:970,opacity:.7}}/>
  <div className="tour-outro"><Kicker>JAYSZRS.MY.ID</Kicker><Title lines={['Mulai dari proyek.']} italic={0} size={127}/>
  <Copy at={6}>Lihat studi kasusnya. Kalau ada ide buat digarap bareng, mampir ke Kontak.</Copy><div className="tour-outro-buttons" style={{opacity:p}}><b>Lihat proyek &nbsp; ↗</b><span>Kontak saya</span></div></div>
 </AbsoluteFill>
}
const shots=[Identity,Websites,App,Journey,Workflow,Credentials,Visual,Services,Close];
const labels=['Beranda','Proyek / Website','Proyek / UI','Perjalanan','Keahlian','Pencapaian','Karya visual','Layanan','Kontak'];
function Folio(){
 const f=useCurrentFrame();const index=beats.slice(1).findIndex(stop=>f<stop);
 const light=[1,3,5,7].includes(index);if(index===0||index===8)return null;
 return <div className={'tour-rail '+(light?'light':'dark')}><span>JAY SZRS</span><div/><span>{labels[index].toUpperCase()}</span></div>
}
function Cut(){
 const f=useCurrentFrame();const b=beats.slice(1,-1).find(t=>t-5<=f && f<t+8);if(!b)return null;
 const u=(f-b+5)/13;
 return <div style={{position:'absolute',top:0,bottom:0,width:128,background:'linear-gradient(90deg,transparent,#bcbcbc 57%,#f4f4f4 72%,transparent)',opacity:.65*Math.sin(u*Math.PI),left:(-160+2250*smooth(clamp(u)))+'px',transform:'skewX(-12deg)'}}/>
}
export function PortfolioTour(){
 const [fontHandle]=useState(()=>delayRender('Loading portfolio typeface'));
 useEffect(()=>{Promise.all([document.fonts.load('500 80px Jakarta'),document.fonts.load('750 80px Jakarta')]).then(()=>continueRender(fontHandle)).catch(cancelRender)},[fontHandle]);
 return <AbsoluteFill className="tour-film">{shots.map((Scene,i)=><Sequence key={labels[i]} name={labels[i]} from={beats[i]} durationInFrames={beats[i+1]-beats[i]}><Scene/></Sequence>)}<Folio/><Cut/><Audio src={staticFile('tour/tour.m4a')}/></AbsoluteFill>
}


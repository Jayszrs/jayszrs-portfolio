import {AbsoluteFill, Audio, Easing, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import type {ReactNode} from 'react';
import {FontReady} from './Composition';
import {activities, employment, internships, projects, Records, schools} from './OrangeGallery';
import './studio-film.css';

const smooth = Easing.bezier(.22,.84,.24,1);
const ease = (f:number, start:number, duration:number) => smooth(Math.max(0, Math.min(1,(f-start)/duration)));
const source = (image:string) => staticFile('projects/'+image+'.webp');
const glyphs = [
  'M3 5h18v12H3z M8 21h8 M12 17v4',
  'm8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20',
  'M5 4h14a2 2 0 0 1 2 2v10H9l-5 4V6z',
  'M6 3h12v18H6z M11 17h2',
  'm12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10'
];
function Atmosphere({closing = false}: {closing?: boolean}) {
  const f=useCurrentFrame();
  return <AbsoluteFill className={'sf-air'+(closing?' sf-air-close':'')}>{[[11,16],[84,18],[9,74],[88,77],[24,88]].map(([x,y],i)=>
    <svg key={i} viewBox="0 0 24 24" className="sf-glyph" style={{left:x+'%',top:y+'%',translate:`0 ${Math.sin(f/65+i)*10}px`,rotate:`${Math.sin(f/90+i)*13}deg`}}><path d={glyphs[i]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/></svg>
  )}</AbsoluteFill>;
}
function Mark({children}:{children:string}) {
  const f=useCurrentFrame();
  return <span className="sf-mark"><i style={{scale:`${ease(f,10,24)} 1`}}/>{children}</span>;
}
function Title({close=false}:{close?:boolean}) {
  const f=useCurrentFrame();
  const first=close?ease(f,0,25):.88+.12*ease(f,0,18);
  const second=close?ease(f,6,27):.38+.62*ease(f,0,26);
  const detail=ease(f,19,24);
  return <AbsoluteFill className={'sf-title'+(close?' sf-title-close':'')}>
    <p style={{opacity:first,translate:`0 ${(1-first)*24}px`}}>{close?'Jaelani Surya Saputra':'Portofolio Jaelani Surya Saputra'}</p>
    <h1><span className="sf-title-window"><span style={{translate:`0 ${(1-first)*105}%`}}>{close?'Mari':'Dari ide,'}</span></span>{' '}
      <span className="sf-title-window"><span style={{translate:`0 ${(1-second)*108}%`}}><Mark>{close?'berkolaborasi.':'menjadi karya.'}</Mark></span></span></h1>
    {close&&<p className="sf-url" style={{opacity:detail,translate:`0 ${(1-detail)*21}px`}}>jayszrs.my.id <span aria-hidden="true">↗</span></p>}
  </AbsoluteFill>;
}
function BrowserScreen({index}:{index:number}) {
  const item=projects[index];
  return <div className="sf-device"><div className="sf-chrome"><i/><i/><i/></div><Img src={source(item.image)} style={{objectFit:item.contain?'contain':'cover'}}/></div>;
}
function DemoCursor({from, target, click}: {from:number[]; target:number[]; click:number}) {
  const frame = useCurrentFrame();
  const travel = ease(frame, click-21, 21);
  const ring = ease(frame, click, 13);
  const exit = ease(frame, click+8, 13);
  const press = Math.sin(Math.PI * ease(frame,click-2,8));
  return <div className="sf-pointer" style={{left:(from[0]+(target[0]-from[0])*travel)+'%',top:(from[1]+(target[1]-from[1])*travel)+'%',opacity:ease(frame,click-25,8)*(1-exit),scale:1-.15*press}}>
    {ring>0 && ring<1 && <i style={{transform:`translate(-50%,-50%) scale(${.25+ring*1.25})`, opacity:1-ring}}/>}
    <svg viewBox="0 0 28 34" width="46" aria-hidden="true"><path d="m2 2 22 16-10 1-4 11Z" fill="#fff9f1" stroke="#241109" strokeWidth="2.1" strokeLinejoin="round"/></svg>
  </div>;
}

function Demo({index, title, mark}:{index:number;title:string;mark:string}) {
  const frame = useCurrentFrame();
  const enter = ease(frame,0,22);
  const isApp = index===4;
  const isCashier = index===3;
  const click = isCashier?39:44;
  const reveal = ease(frame,click+1,13);
  const payment = ease(frame,76,12);
  const detail = {opacity: reveal, clipPath: `inset(0 ${100*(1-reveal)}% 0 0 round 2px)`};
  const action = isApp ? ['Ketuk tab Route', 'Peta rute terbuka'] : isCashier ? ['Tambah Air Mineral ke keranjang', 'Klik Save Order'] : ['Klik Lihat Detail', 'Spesifikasi batu terbuka'];
  return <AbsoluteFill className={'sf-demo'+(isApp?' sf-app-demo':'')}>
    <div className="sf-demo-caption" style={{transform:`translateY(${(1-enter)*57}px)`}}>
      <p>{projects[index].title}</p><h1>{title}<br/><Mark>{mark}</Mark></h1>
      <div className="sf-demo-action" style={{opacity:ease(frame,10,13)}}>{isCashier&&frame>=76?'Pesanan tersimpan':frame>=click+8?action[1]:action[0]}</div>
    </div>
    <div className="sf-demo-media" style={{transform:`perspective(1800px) translateY(${(1-enter)*120}px) rotateY(${-9+6*enter}deg) rotateZ(${2-enter}deg) scale(${.94+.06*enter+.025*reveal})`}}>
      {isApp ? <div className="sf-handset">
        <Img src={source('app-home')}/>
        <Img src={source('app-route')} style={{opacity:reveal,clipPath:`inset(${100*(1-reveal)}% 0 0 0)`}}/>
        <DemoCursor from={[61,69]} target={[35,90.5]} click={click}/>
      </div> : <div className="sf-device">
        <div className="sf-chrome"><i/><i/><i/></div>
        <div className={'sf-demo-screen'+(isCashier?' sf-pos':'')}>
          <Img src={source(isCashier?'pos-cashier':'catalog')}/>
          {isCashier ?
            <div className="sf-cart" style={{opacity:reveal}}><strong>Cart</strong><span>Air mineral 600ml <b>Rp 7.000</b></span><span>Total <b>Rp 7.000</b></span><div>Save Order</div></div>
            : <Img src={source('stone')} style={detail}/>}
          {isCashier && <div className="sf-order-saved" style={{opacity:payment}}>Pesanan tersimpan</div>}
          <DemoCursor from={isCashier?[26,73]:[27,93]} target={isCashier?[5,59]:[12.7,72.8]} click={click}/>
          {isCashier && <DemoCursor from={[72,79]} target={[88.5,54]} click={75}/>}
        </div>
      </div>}
    </div>
  </AbsoluteFill>;
}
function Ribbons() {
  const f=useCurrentFrame();
  const {width,height}=useVideoConfig();
  const phone=height>width;
  const card=phone?419:405;
  const step=card+19;
  const progress=Math.max(0,Math.min(1,(f-9)/206));
  const travel=progress-Math.sin(2*Math.PI*progress)*.07;
  const margin=phone?148:132;
  const distance=step*(projects.length-1)+card-width+margin*2;
  return <AbsoluteFill className="sf-ribbons">
    <div className="sf-ribbon-label">Galeri proyek</div>
    <div className="sf-ribbon-track" style={{translate:`${margin-distance*travel}px 0`,rotate:'-1.2deg'}}>
      {projects.map((p,i)=><div key={p.image} className="sf-ribbon" style={{width:card,left:i*step,top:(i%3)*24,translate:`0 ${(1-ease(f,i%6*3,24))*185}px`}}>
        <Img src={source(p.image)} style={{objectFit:p.contain?'contain':'cover',objectPosition:'center'}}/>
        <div><h2>{p.title}</h2><p>{p.note}</p></div>
      </div>)}
    </div>
    <div className="sf-gallery-progress"><i style={{scale:`${travel} 1`}}/></div>
  </AbsoluteFill>;
}
function Wall() {
  const f=useCurrentFrame();
  const {width,height}=useVideoConfig();
  const phone=height>width;
  const stride=phone?456:580;
  const row=phone?340:353;
  const track=(f/193)*stride*2;
  return <AbsoluteFill className="sf-wall">
    <div className="sf-wall-plane" style={{transform:`perspective(2600px) rotateX(13deg) rotateZ(-13deg) translate(${-stride-track}px,${-row*.72+f*.32}px)`}}>
      {Array.from({length:42},(_,i)=>{const index=(i%7+(Math.floor(i/7)*3))%projects.length;
        return <div key={i} className="sf-wall-screen" style={{left:(i%7)*stride,top:Math.floor(i/7)*row,width:stride-30,height:row-23}}><BrowserScreen index={index}/><b>{projects[index].title}</b></div>;})}
    </div>
    <div className="sf-wall-caption"><span key={Math.floor(f/97)} style={{translate:`0 ${(1-ease(f%97,0,17))*40}px`}}>{f<97?'Website & aplikasi':'Desain & teknologi'}</span></div>
  </AbsoluteFill>;
}

const overlap = 19;
type Entrance = 'diagonal' | 'from-bottom' | 'from-top' | 'aperture' | 'expand' | 'slide' | 'fold';
const reveals: Record<Entrance, (p: number) => string> = {
  diagonal: p => `polygon(0 0, ${-10+123*p}% 0, ${-22+123*p}% 100%, 0 100%)`,
  'from-bottom': p => `inset(${100*(1-p)}% 0 0)`,
  'from-top': p => `inset(0 0 ${100*(1-p)}%)`,
  aperture: p => `circle(${127*p}% at 63% 55%)`,
  expand: p => `inset(${33*(1-p)}% ${50*(1-p)}%)`,
  slide: p => `inset(0 ${100*(1-p)}% 0 0)`,
  fold: p => `polygon(0 0, 100% 0, 100% ${-18+120*p}%, 50% ${-6+120*p}%, 0 ${-18+120*p}%)`,
};

function Reveal({children, entrance, closing = false}: {children: ReactNode; entrance: Entrance; closing?: boolean}) {
  const f = useCurrentFrame();
  const progress = ease(f,0,overlap);
  const leading = ease(f,0,overlap-3);
  return <>
    {f<overlap && <AbsoluteFill className={'sf-transition-edge'+(closing?' sf-transition-edge-close':'')} style={{clipPath:leading===1?'none':reveals[entrance](leading)}}/>}
    <AbsoluteFill style={{clipPath:progress===1?'none':reveals[entrance](progress)}}>
      <Atmosphere closing={closing}/>
      {children}
    </AbsoluteFill>
  </>;
}
export function StudioFilm() {
  const {width,height}=useVideoConfig();
  return <AbsoluteFill className={'film studio-film'+(height>width?' sf-phone edition-phone':'')}>
    <FontReady/>
    <Sequence durationInFrames={113+overlap} name="Pembuka"><Atmosphere/><Title/></Sequence>
    <Sequence from={113} durationInFrames={133+overlap} name="Katalog Fazma Stone"><Reveal entrance="diagonal"><Demo index={0} title="Batu alam," mark="dalam katalog."/></Reveal></Sequence>
    <Sequence from={246} durationInFrames={219+overlap} name="Deretan 14 proyek"><Reveal entrance="slide"><Ribbons/></Reveal></Sequence>
    <Sequence from={465} durationInFrames={194+overlap} name="Galeri diagonal"><Reveal entrance="fold"><Wall/></Reveal></Sequence>
    <Sequence from={659} durationInFrames={113+overlap} name="Aplikasi BisKita"><Reveal entrance="aperture"><Demo index={4} title="Rute dan jadwal" mark="di ponsel."/></Reveal></Sequence>
    <Sequence from={772} durationInFrames={102+overlap} name="Sistem kasir"><Reveal entrance="expand"><Demo index={3} title="Dari pesanan" mark="ke transaksi."/></Reveal></Sequence>
    <Sequence from={874} durationInFrames={166+overlap} name="Pengalaman kerja"><Reveal entrance="from-bottom"><Records title="Pengalaman kerja" polished rows={employment}/></Reveal></Sequence>
    <Sequence from={1040} durationInFrames={116+overlap} name="Pengalaman magang"><Reveal entrance="slide"><Records title="Pengalaman magang" polished rows={internships}/></Reveal></Sequence>
    <Sequence from={1156} durationInFrames={151+overlap} name="Pendidikan"><Reveal entrance="from-top"><Records title="Pendidikan" polished rows={schools}/></Reveal></Sequence>
    <Sequence from={1307} durationInFrames={167+overlap} name="Organisasi dan relawan"><Reveal entrance="expand"><Records compact title="Organisasi & kegiatan sukarela" polished rows={activities}/></Reveal></Sequence>
    <Sequence from={1474} durationInFrames={146} name="Kontak"><Reveal entrance="diagonal" closing><Title close/></Reveal></Sequence>
    <Audio src={staticFile('projects/ember-studio.m4a')}/>
  </AbsoluteFill>;
}



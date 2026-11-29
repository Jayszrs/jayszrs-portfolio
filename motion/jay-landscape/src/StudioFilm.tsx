import {AbsoluteFill, Audio, Easing, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FontReady} from './Composition';
import {activities, employment, internships, projects, Records, schools} from './OrangeGallery';
import './studio-film.css';

const smooth = Easing.bezier(.22,.84,.24,1);
const ease = (f:number, start:number, duration:number) => smooth(Math.max(0, Math.min(1,(f-start)/duration)));
const source = (image:string) => staticFile('projects/'+image+'.webp');
const amber = ['#ff652b','#ff7a42','#f45122','#ff864e','#ff6c33'];
const glyphs = [
  'M3 5h18v12H3z M8 21h8 M12 17v4',
  'm8 7-5 5 5 5m8-10 5 5-5 5m-3-13-2 20',
  'M5 4h14a2 2 0 0 1 2 2v10H9l-5 4V6z',
  'M6 3h12v18H6z M11 17h2',
  'm12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5 M12 12v10'
];
function Atmosphere() {
  const f=useCurrentFrame();
  return <AbsoluteFill className="sf-air">{[[7,12],[90,16],[4,70],[85,84],[29,92]].map(([x,y],i)=>
    <svg key={i} viewBox="0 0 24 24" className="sf-glyph" style={{left:x+'%',top:y+'%',transform:`translateY(${Math.sin(f/45+i)*14}px) rotate(${Math.sin(f/75+i)*15}deg)`}}><path d={glyphs[i]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round"/></svg>
  )}</AbsoluteFill>;
}
function Mark({children}:{children:string}) {
  const f=useCurrentFrame();
  return <span className="sf-mark"><i style={{transform:`scaleX(${ease(f,5,17)})`}}/>{children}</span>;
}
function Title({close=false}:{close?:boolean}) {
  const f=useCurrentFrame();
  const t=ease(f,0,18);
  return <AbsoluteFill className="sf-title" style={{transform:`translateY(${(1-t)*50}px) scale(${.97+t*.03})`}}>
    <p>{close?'Jaelani Surya Saputra':'Portofolio Jaelani Surya Saputra'}</p>
    <h1>{close?'Mari':'Dari ide,'}<br/><Mark>{close?'berkolaborasi.':'menjadi karya.'}</Mark></h1>
    {close&&<p className="sf-url">jayszrs.my.id</p>}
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
  return <div className="sf-pointer" style={{left:(from[0]+(target[0]-from[0])*travel)+'%',top:(from[1]+(target[1]-from[1])*travel)+'%',opacity:ease(frame,click-25,8)*(1-exit)}}>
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
  const action = isApp ? ['Ketuk tab Route', 'Peta rute terbuka'] : isCashier ? ['Tambah Air Mineral ke keranjang', 'Klik Save Order'] : ['Klik Lihat Detail', 'Spesifikasi batu terbuka'];
  return <AbsoluteFill className={'sf-demo'+(isApp?' sf-app-demo':'')}>
    <div className="sf-demo-caption" style={{transform:`translateY(${(1-enter)*57}px)`}}>
      <p>{projects[index].title}</p><h1>{title}<br/><Mark>{mark}</Mark></h1>
      <div className="sf-demo-action" style={{opacity:ease(frame,10,13)}}>{isCashier&&frame>=76?'Pesanan tersimpan':frame>=click+8?action[1]:action[0]}</div>
    </div>
    <div className="sf-demo-media" style={{transform:`perspective(1800px) translateY(${(1-enter)*120}px) rotateY(${-9+6*enter}deg) rotateZ(${2-enter}deg) scale(${.94+.06*enter+.025*reveal})`}}>
      {isApp ? <div className="sf-handset">
        <Img src={source('app-home')}/>
        <Img src={source('app-route')} style={{opacity:reveal}}/>
        <DemoCursor from={[61,69]} target={[35,90.5]} click={click}/>
      </div> : <div className="sf-device">
        <div className="sf-chrome"><i/><i/><i/></div>
        <div className={'sf-demo-screen'+(isCashier?' sf-pos':'')}>
          <Img src={source(isCashier?'pos-cashier':'catalog')}/>
          {isCashier ?
            <div className="sf-cart" style={{opacity:reveal}}><strong>Cart</strong><span>Air mineral 600ml <b>Rp 7.000</b></span><span>Total <b>Rp 7.000</b></span><div>Save Order</div></div>
            : <Img src={source('stone')} style={{opacity:reveal}}/>}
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
  const card=phone?315:324;
  const step=card-7;
  const progress=Math.max(0,Math.min(1,(f-9)/206));
  const travel=progress-Math.sin(2*Math.PI*progress)*.07;
  const distance=step*projects.length-width+130;
  return <AbsoluteFill className="sf-ribbons">
    <div className="sf-ribbon-track" style={{transform:`perspective(2800px) translateX(${66-distance*travel}px) rotateZ(-2deg)`}}>
      {projects.map((p,i)=><div key={p.image} className="sf-ribbon" style={{width:card,left:i*step,top:(i%3)*32,transform:`translateY(${(1-ease(f,i%6*3,24))*420}px) rotate(${(i%3-1)*2.2}deg)`}}>
        <h2 style={{background:amber[i%5]}}>{p.title}</h2>
        <Img src={source(p.image)} style={{objectFit:p.contain?'contain':'cover',objectPosition:'center'}}/>
      </div>)}
    </div>
    <div className="sf-ribbon-label">Galeri proyek</div>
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
    <div className="sf-wall-caption"><span>{f<97?'Website & aplikasi':'Desain & teknologi'}</span></div>
  </AbsoluteFill>;
}
function Wipe() {
  const f=useCurrentFrame();
  return <AbsoluteFill className="sf-wipe" style={{transform:`translateX(${-118+236*ease(f,0,16)}%) skewX(-11deg)`}}/>;
}
export function StudioFilm() {
  const {width,height}=useVideoConfig();
  return <AbsoluteFill className={'film studio-film'+(height>width?' sf-phone edition-phone':'')}>
    <FontReady/><Atmosphere/>
    <Sequence durationInFrames={113} name="Pembuka"><Title/></Sequence>
    <Sequence from={113} durationInFrames={133} name="Katalog Fazma Stone"><Demo index={0} title="Batu alam," mark="dalam katalog."/></Sequence>
    <Sequence from={246} durationInFrames={219} name="Deretan 14 proyek"><Ribbons/></Sequence>
    <Sequence from={465} durationInFrames={194} name="Galeri diagonal"><Wall/></Sequence>
    <Sequence from={659} durationInFrames={113} name="Aplikasi BisKita"><Demo index={4} title="Rute dan jadwal" mark="dalam genggaman."/></Sequence>
    <Sequence from={772} durationInFrames={102} name="Sistem kasir"><Demo index={3} title="Dari pesanan" mark="ke transaksi."/></Sequence>
    <Sequence from={874} durationInFrames={166} name="Pengalaman kerja"><Records title="Pengalaman kerja" polished rows={employment}/></Sequence>
    <Sequence from={1040} durationInFrames={116} name="Pengalaman magang"><Records title="Pengalaman magang" polished rows={internships}/></Sequence>
    <Sequence from={1156} durationInFrames={151} name="Pendidikan"><Records title="Pendidikan" polished rows={schools}/></Sequence>
    <Sequence from={1307} durationInFrames={167} name="Organisasi dan relawan"><Records compact title="Organisasi & kegiatan sukarela" polished rows={activities}/></Sequence>
    <Sequence from={1474} durationInFrames={146} name="Kontak"><Title close/></Sequence>
    {[113,246,465,659,874,1474].map(n=><Sequence key={n} from={n-8} durationInFrames={17} name="Usapan warna"><Wipe/></Sequence>)}
    <Audio src={staticFile('projects/ember-studio.m4a')}/>
  </AbsoluteFill>;
}



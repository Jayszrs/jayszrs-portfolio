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
  return <AbsoluteFill className={'sf-air'+(closing?' sf-air-close':'')}>{[[6,8],[91,9],[5,87],[92,90],[25,91]].map(([x,y],i)=>
    <svg key={i} viewBox="0 0 24 24" className="sf-glyph" style={{left:x+'%',top:y+'%',translate:`0 ${Math.sin(f/65+i)*10}px`,rotate:`${Math.sin(f/90+i)*13}deg`}}><path d={glyphs[i]} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"/></svg>
  )}</AbsoluteFill>;
}
function Mark({children}:{children:string}) {
  const f=useCurrentFrame();
  return <span className="sf-mark"><i style={{scale:`${ease(f,10,24)} 1`}}/>{children}</span>;
}
function Opening() {
  const frame = useCurrentFrame();
  const settle = ease(frame,0,30);
  const offset = 1-settle;
  return <AbsoluteFill className="sf-title sf-opening">
    <h1 style={{scale:.88+.12*settle,opacity:.75+.25*settle}}>
      <span style={{translate:`${-57*offset}px 0`}}>Portfolio</span>{' '}
      <span style={{translate:`${57*offset}px 0`}}><Mark>Jay Szrs</Mark></span>
    </h1>
  </AbsoluteFill>;
}

function Closing() {
  const f=useCurrentFrame();
  const first=ease(f,0,25);
  const second=ease(f,6,27);
  const detail=ease(f,31,25);
  const turn=(1-ease(f,36,31))*-25;
  return <AbsoluteFill className="sf-title sf-title-close">
    <p style={{opacity:first,translate:`0 ${(1-first)*24}px`}}>Jaelani Surya Saputra</p>
    <h1><span className="sf-title-window"><span style={{translate:`0 ${(1-first)*105}%`}}>Mari</span></span>{' '}
      <span className="sf-title-window"><span style={{translate:`0 ${(1-second)*108}%`}}><Mark>berkolaborasi.</Mark></span></span></h1>
    <p className="sf-url" style={{opacity:detail,scale:.88+.12*detail,translate:`0 ${(1-detail)*28}px`}}>
      <span>jayszrs.my.id</span>
      <span className="sf-address-arrow" aria-hidden="true" style={{rotate:`${turn}deg`}}>↗</span>
    </p>
  </AbsoluteFill>;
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
  const isCatalog = index===0;
  const lead = isCatalog ? -1 : 1;
  const click = isCashier?39:44;
  const resultFrame = isCashier ? 77 : click+4;
  const result = frame >= resultFrame;
  const resultOpacity = result ? .65+.35*ease(frame,resultFrame,9) : 1;
  const action = isApp ? ['Ketuk tab Route', 'Peta rute terbuka'] : isCashier ? ['Pilih menu', 'Struk transaksi'] : ['Klik Lihat Detail', 'Spesifikasi batu terbuka'];
  const caption = result ? action[1] : isCashier&&frame>=click+8 ? 'Klik Save Order' : action[0];
  const browserScreen = isCashier ? (result?'pos-receipt':'pos-cashier') : (result?'stone':'catalog');
  const tilt = lead*(9*(1-enter)+1.4*Math.sin(frame/72));
  const offset = lead*(1-enter)*42;
  return <AbsoluteFill className={`sf-demo${isApp?' sf-app-demo':''}${isCatalog?' sf-catalog-demo':''}`} style={{display:'grid'}}>
    <div className="sf-demo-caption" style={{translate:`${-lead*(1-enter)*16}px 0`}}>
      <p>{projects[index].title}</p><h1>{title}<br/><Mark>{mark}</Mark></h1>
      <div className="sf-demo-action" style={{opacity:ease(frame,10,13)}}>{caption}</div>
    </div>
    <div className="sf-demo-media" style={{transform:`perspective(2100px) translate3d(${offset}px,${(1-enter)*14}px,0) rotateY(${tilt}deg) scale(${.9+.1*enter})`}}>
      {isApp ? <div className="sf-handset">
        <Img src={source(result?'app-route':'app-home')} style={{opacity:resultOpacity}}/>
        <DemoCursor from={[61,69]} target={[35,90.5]} click={click}/>
      </div> : <div className="sf-device">
        <div className="sf-chrome"><i/><i/><i/></div>
        <div className="sf-demo-screen">
          <Img className={isCashier&&result?'sf-receipt':undefined} src={source(browserScreen)} style={{opacity:resultOpacity}}/>
          <DemoCursor from={isCashier?[26,73]:[27,93]} target={isCashier?[5,48]:[12.7,72.8]} click={click}/>
          {isCashier && <DemoCursor from={[72,75]} target={[90,41.5]} click={75}/>}
        </div>
      </div>}
    </div>
  </AbsoluteFill>;
}
function ProjectWall() {
  const frame = useCurrentFrame();
  const {width,height} = useVideoConfig();
  const portrait = height > width;
  const columns = portrait ? 3 : 5;
  const rows = Array.from({length:Math.ceil(projects.length/columns)},(_,row)=>
    projects.slice(row*columns,(row+1)*columns));
  const settle = ease(frame,0,36);
  const turn = ease(frame,64,58)-ease(frame,202,47);
  const scroll = ease(frame,12,255);
  const extent = portrait ? .38 : 1;
  const x = extent*(89*(1-settle)+32-65*scroll-26*turn);
  const y = 38*(1-settle)+17*scroll-23*turn;
  const pitch = 10*(1-settle)+16*turn;
  const yaw = -13*(1-settle)+8*turn-2*scroll;
  const roll = (portrait ? .53 : 1)*(-4*(1-settle)-9.5*turn);
  const size = .86+.12*settle-(portrait?.09:.13)*turn;
  return <AbsoluteFill className="sf-gallery">
    <h2><Mark>Galeri proyek</Mark></h2>
    <div className="sf-wall-viewport">
      <div className="sf-wall" style={{transform:`perspective(2500px) translate3d(${x}px,${y}px,0) rotateX(${pitch}deg) rotateY(${yaw}deg) rotateZ(${roll}deg) scale(${size})`}}>
        {rows.map((items,row)=><div key={items[0].image} className="sf-wall-row" style={{translate:`${(row%2===0?1:-1)*(settle+turn)*extent*14}px 0`}}>
          {items.map(item=><figure className="sf-wall-project" key={item.image}>
            <Img src={source(item.image)} style={{objectFit:item.contain?'contain':'cover'}}/>
            <figcaption>{item.title}</figcaption>
          </figure>)}
        </div>)}
      </div>
    </div>
  </AbsoluteFill>;
}

const specialties = [
  {label: 'Pengembangan web', icon: glyphs[1]},
  {label: 'Infrastruktur TI', icon: glyphs[0]},
  {label: 'Penyuntingan video', icon: glyphs[2]},
];

function FeaturePills() {
  const frame=useCurrentFrame();
  return <AbsoluteFill className="sf-specialties" style={{display:'grid'}}>
    <h2><Mark>Keahlian</Mark></h2>
    <div className="sf-specialty-list">
      {specialties.map(({label,icon},index)=>{
        const enter=ease(frame,7+index*13,23);
        const fromLeft=index%2===0;
        return <div key={label} className="sf-specialty"
          style={{opacity:enter,scale:.91+.09*enter,translate:`${(fromLeft?-65:65)*(1-enter)}px 0`}}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon}/></svg>
          <span>{label}</span>
        </div>;
      })}
    </div>
  </AbsoluteFill>;
}

function Shot({children, duration, opening, closing, across}: {
  children: ReactNode; duration: number; opening: boolean; closing: boolean; across: boolean;
}) {
  const frame = useCurrentFrame();
  const enter = opening ? 1 : ease(frame,0,11);
  const leave = closing ? 0 : ease(frame,duration-8,7);
  const offset = (1-enter)*36-leave*15;
  return <AbsoluteFill style={{opacity:enter*(1-leave),translate:across?`${offset}px 0`:`0 ${offset}px`}}>
    {children}
  </AbsoluteFill>;
}

function Scene({children,name,from=0,duration,closing=false,across=false}: {
  children: ReactNode; name: string; from?: number; duration: number; closing?: boolean; across?: boolean;
}) {
  return <Sequence from={from} durationInFrames={duration} name={name}>
    {closing && <Atmosphere closing/>}
    <Shot duration={duration} opening={from===0} closing={closing} across={across}>{children}</Shot>
  </Sequence>;
}
export function StudioFilm() {
  const {width,height}=useVideoConfig();
  return <AbsoluteFill className={'film studio-film'+(height>width?' sf-phone edition-phone':'')}>
    <FontReady/><Atmosphere/>
    <Scene duration={113} name="Pembuka"><Opening/></Scene>
    <Scene from={113} duration={133} name="Katalog Fazma Stone" across><Demo index={0} title="Batu alam," mark="dalam katalog."/></Scene>
    <Scene from={246} duration={287} name="Galeri semua proyek" across><ProjectWall/></Scene>
    <Scene from={533} duration={126} name="Keahlian"><FeaturePills/></Scene>
    <Scene from={659} duration={113} name="Aplikasi BisKita"><Demo index={4} title="Rute dan jadwal" mark="di ponsel."/></Scene>
    <Scene from={772} duration={102} name="Sistem kasir"><Demo index={3} title="Dari pesanan" mark="ke transaksi."/></Scene>
    <Scene from={874} duration={166} name="Pengalaman kerja"><Records title="Pengalaman kerja" polished rows={employment}/></Scene>
    <Scene from={1040} duration={116} name="Pengalaman magang"><Records title="Pengalaman magang" polished rows={internships}/></Scene>
    <Scene from={1156} duration={151} name="Pendidikan"><Records title="Pendidikan" polished rows={schools}/></Scene>
    <Scene from={1307} duration={167} name="Organisasi dan relawan"><Records compact title="Organisasi & kegiatan sukarela" polished rows={activities}/></Scene>
    <Scene from={1474} duration={146} name="Kontak" closing><Closing/></Scene>
    <Audio src={staticFile('projects/ember-studio.m4a')}/>
  </AbsoluteFill>;
}



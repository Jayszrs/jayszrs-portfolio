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
  const settle = ease(frame,0,21);
  const name = ease(frame,5,21);
  return <AbsoluteFill className="sf-title sf-opening">
    <h1 style={{scale:.94+.06*settle}}>
      <span className="sf-title-window"><span style={{translate:`${-36*(1-settle)}px ${30*(1-settle)}%`}}>Portfolio</span></span>
      <span className="sf-title-window"><span style={{translate:`${36*(1-name)}px ${75*(1-name)}%`}}><Mark>Jay Szrs</Mark></span></span>
    </h1>
    <i className="sf-opening-line" style={{translate:`${-180+360*frame/112}px 0`,opacity:Math.sin(Math.PI*frame/112)}}/>
  </AbsoluteFill>;
}

function Closing() {
  const f=useCurrentFrame();
  const first=ease(f,0,25);
  const second=ease(f,6,27);
  const detail=ease(f,30,22);
  const turn=(1-ease(f,35,25))*-25;
  return <AbsoluteFill className="sf-title sf-title-close">
    <p style={{opacity:first,translate:`0 ${(1-first)*24}px`}}>Jaelani Surya Saputra</p>
    <h1><span className="sf-title-window"><span style={{translate:`0 ${(1-first)*105}%`}}>Mari</span></span>{' '}
      <span className="sf-title-window"><span style={{translate:`0 ${(1-second)*108}%`}}><Mark>berkolaborasi.</Mark></span></span></h1>
    <p className="sf-url" style={{opacity:detail,scale:.66+.34*detail,translate:`0 ${(1-detail)*42}px`}}>
      <span>jayszrs.my.id</span>
      <span className="sf-address-arrow" aria-hidden="true" style={{rotate:`${turn}deg`}}>↗</span>
      <i className="sf-url-shine" style={{left:`${-16+130*ease(f,48,34)}%`}}/>
    </p>
  </AbsoluteFill>;
}
function PointerGlyph() {
  return <svg viewBox="0 0 28 34" width="46" aria-hidden="true"><path d="m2 2 22 16-10 1-4 11Z" fill="#fff9f1" stroke="#241109" strokeWidth="2.1" strokeLinejoin="round"/></svg>;
}

function DemoCursor({from, target, click}: {from:number[]; target:number[]; click:number}) {
  const frame = useCurrentFrame();
  const travel = ease(frame, click-21, 21);
  const ring = ease(frame, click, 13);
  const exit = ease(frame, click+8, 13);
  const press = Math.sin(Math.PI * ease(frame,click-2,8));
  return <div className="sf-pointer" style={{left:(from[0]+(target[0]-from[0])*travel)+'%',top:(from[1]+(target[1]-from[1])*travel)+'%',opacity:ease(frame,click-25,8)*(1-exit),scale:1-.15*press}}>
    {ring>0 && ring<1 && <i style={{transform:`translate(-50%,-50%) scale(${.25+ring*1.25})`, opacity:1-ring}}/>}
    <PointerGlyph/>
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
  const rack = ease(frame,click-5,18);
  const tilt = lead*(16*(1-enter)+5-8*rack);
  const offset = lead*(1-enter)*200;
  return <AbsoluteFill className={`sf-demo${isApp?' sf-app-demo':''}${isCatalog?' sf-catalog-demo':''}`} style={{display:'grid'}}>
    <div className="sf-demo-caption">
      <p style={{opacity:enter}}>{projects[index].title}</p>
      <h1><span className="sf-title-window"><span style={{translate:`0 ${(1-enter)*108}%`}}>{title}</span></span>
        <span className="sf-title-window"><span style={{translate:`0 ${(1-ease(frame,5,19))*108}%`}}><Mark>{mark}</Mark></span></span></h1>
      <div className="sf-demo-action" style={{opacity:ease(frame,10,13)}}>{caption}</div>
    </div>
    <div className="sf-demo-media" style={{transform:`perspective(2100px) translate3d(${offset}px,${(1-enter)*45}px,0) rotateY(${tilt}deg) rotateZ(${lead*(1-enter)*-5}deg) scale(${.87+.13*enter+.035*rack})`}}>
      {isApp ? <div className="sf-handset">
        <Img src={source(result?'app-route':'app-home')} style={{opacity:resultOpacity}}/>
        <DemoCursor from={[61,69]} target={[35,90.5]} click={click}/>
      </div> : <div className="sf-device">
        <div className="sf-chrome"><i/><i/><i/><span>{projects[index].title}</span></div>
        <div className="sf-demo-screen">
          <Img className={isCashier&&result?'sf-receipt':undefined} src={source(browserScreen)} style={{opacity:resultOpacity}}/>
          <DemoCursor from={isCashier?[26,73]:[27,93]} target={isCashier?[5,48]:[12.7,72.8]} click={click}/>
          {isCashier && <DemoCursor from={[72,75]} target={[90,41.5]} click={75}/>}
        </div>
      </div>}
    </div>
  </AbsoluteFill>;
}

function ProjectScroll() {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames} = useVideoConfig();
  const portrait = height > width;
  const columnCount = portrait ? 2 : 3;
  const cardHeight = portrait ? 430 : 410;
  const gap = portrait ? 44 : 40;
  const progress = frame / durationInFrames;

  return <AbsoluteFill className="sf-project-scroll">
    <div className="sf-project-tracks" style={{gap}}>
      {Array.from({length: columnCount}, (_, column) => {
        const items = projects.filter((_, index) => index % columnCount === column);
        const period = items.length * (cardHeight + gap);
        const direction = column % 2 ? -1 : 1;
        const phase = (progress * direction + column * .21 + .08 + 1) % 1;

        // The duplicate cards meet at the same position when a column wraps.
        return <div key={column} className="sf-project-track" style={{gap, translate: `0 ${-phase * period}px`}}>
          {[...items, ...items].map((project, index) => <figure className="sf-project-preview" key={index} style={{height: cardHeight}}>
            <Img src={source(project.image)} alt={project.title} style={{objectFit: project.contain ? 'contain' : 'cover'}}/>
          </figure>)}
        </div>;
      })}
    </div>
    <div className="sf-pointer" aria-hidden="true" style={{
      left: `${76 - 15 * progress}%`, top: `${70 - 15 * progress}%`,
      opacity: ease(frame, 12, 16) * (1 - ease(frame, durationInFrames - 24, 17)),
    }}><PointerGlyph/></div>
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
          style={{opacity:enter,scale:.91+.09*enter,translate:`${(fromLeft?-220:220)*(1-enter)}px ${62*(1-enter)}px`}}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon}/></svg>
          <span>{label}</span>
        </div>;
      })}
    </div>
  </AbsoluteFill>;
}

function RecordTitle({title, tone}: {title: string; tone: 'ink' | 'orange'}) {
  const frame = useCurrentFrame();
  return <AbsoluteFill className={`sf-record-title sf-record-title-${tone}`}>
    <div aria-hidden="true" className="sf-record-type">
      {[0,1,2,3,4].map(row=><div key={row} style={{translate:`${(row%2?1:-1)*(frame*9-100)}px 0`}}>
        {Array(4).fill(title).join(' · ')}
      </div>)}
    </div>
    <h2 style={{scale:.85+.15*ease(frame,0,12)}}>{title}</h2>
  </AbsoluteFill>;
}

function RecordChapter({title,rows,compact=false,tone}: {
  title: string; rows: string[][]; compact?: boolean; tone: 'ink' | 'orange';
}) {
  return <>
    <Sequence durationInFrames={20} name="Judul"><RecordTitle title={title} tone={tone}/></Sequence>
    <Sequence from={20} trimBefore={8} name="Daftar"><Records title={title} rows={rows} compact={compact} polished/></Sequence>
  </>;
}

function Scene({children,name,from=0,duration,closing=false}: {
  children: ReactNode; name: string; from?: number; duration: number; closing?: boolean;
}) {
  return <Sequence from={from} durationInFrames={duration} name={name}>
    {closing && <Atmosphere closing/>}
    {children}
  </Sequence>;
}
export function StudioFilm() {
  const {width,height}=useVideoConfig();
  return <AbsoluteFill className={'film studio-film'+(height>width?' sf-phone edition-phone':'')}>
    <FontReady/><Atmosphere/>
    <Scene duration={113} name="Pembuka"><Opening/></Scene>
    <Scene from={113} duration={133} name="Katalog Fazma Stone"><Demo index={0} title="Batu alam," mark="dalam katalog."/></Scene>
    <Scene from={246} duration={287} name="Galeri proyek bergulir"><ProjectScroll/></Scene>
    <Scene from={533} duration={126} name="Keahlian"><FeaturePills/></Scene>
    <Scene from={659} duration={113} name="Aplikasi BisKita"><Demo index={4} title="Rute dan jadwal" mark="di ponsel."/></Scene>
    <Scene from={772} duration={102} name="Sistem kasir"><Demo index={3} title="Dari pesanan" mark="ke transaksi."/></Scene>
    <Scene from={874} duration={166} name="Pengalaman kerja"><RecordChapter title="Pengalaman kerja" rows={employment} tone="ink"/></Scene>
    <Scene from={1040} duration={116} name="Pengalaman magang"><RecordChapter title="Pengalaman magang" rows={internships} tone="orange"/></Scene>
    <Scene from={1156} duration={151} name="Pendidikan"><RecordChapter title="Pendidikan" rows={schools} tone="ink"/></Scene>
    <Scene from={1307} duration={167} name="Organisasi dan relawan"><RecordChapter compact title="Organisasi & kegiatan sukarela" rows={activities} tone="orange"/></Scene>
    <Scene from={1474} duration={146} name="Kontak" closing><Closing/></Scene>
    <Audio src={staticFile('projects/ember-studio.m4a')}/>
  </AbsoluteFill>;
}



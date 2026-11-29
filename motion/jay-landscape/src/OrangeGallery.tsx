import {AbsoluteFill, Audio, Easing, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {Cursor, FontReady} from './Composition';
import './orange-gallery.css';

const accelerate = Easing.bezier(.7, 0, .25, 1);
const settle = Easing.bezier(.16, 1, .3, 1);
const fade = (frame: number, start: number, duration: number, easing = settle) =>
  easing(Math.max(0, Math.min(1, (frame - start) / duration)));
const lerp = (a: number, b: number, amount: number) => a + (b - a) * amount;

export const projects = [
  {title: 'Fazma Stone', note: 'Profil perusahaan & katalog batu alam', image: 'catalog'},
  {title: 'Portofolio Jay Szrs', note: 'Situs portofolio & studi kasus', image: 'projects'},
  {title: 'IPNU IPPNU Kota Bekasi', note: 'Portal berita dan kegiatan', image: 'ipnu'},
  {title: 'Sistem Kasir Restoran', note: 'Aplikasi penjualan dan rekap transaksi', image: 'pos-cashier'},
  {title: 'BisKita TransPatriot', note: 'Desain UI/UX untuk rute dan jadwal bus', image: 'app-route', contain: true},
  {title: 'Pemantauan Air', note: 'Prototipe sensor berbasis ESP32', image: 'esp32'},
  {title: 'Budidaya Uang', note: 'Desain UI/UX aplikasi keuangan', image: 'budidaya', contain: true},
  {title: 'INSYFEST 2024', note: 'Juara tiga desain poster', image: 'poster1', contain: true},
  {title: 'The 7th WINACTION', note: 'Poster rekayasa teknologi', image: 'poster0', contain: true},
  {title: 'Prabangkara Harmoni', note: 'Konsep identitas dan desain logo', image: 'logo'},
  {title: 'Analisis Keamanan SIEM', note: 'Studi pemantauan keamanan aplikasi web', image: 'siem'},
  {title: 'Catatan Mengaji Digital', note: 'Aplikasi web untuk SD Bani Saleh', image: 'mengaji'},
  {title: 'Laundryuk', note: 'Aplikasi laundry dan dashboard admin', image: 'laundry'},
  {title: 'Zakat Baznas Kota Bekasi', note: 'Aplikasi mobile layanan zakat', image: 'baznas', contain: true},
];
export const employment = [
  ['Fazma Stone', 'Web Developer & Digital Marketing', 'Februari 2026 – sekarang', 'fazmastone.png'],
  ['Akademi Crypto', 'Editor video pendek', 'Mei – Desember 2025', 'akademi-crypto.jpg'],
  ['Kanal YouTube Fulday', 'Editor video', 'Juni – Desember 2025', 'fulday-original.png'],
  ['PT Karya Intertek Kencana', 'Cleaner Project', 'Juli – September 2024', 'karya-intertek-kencana.png'],
];
export const internships = [
  ['Asuransi Etiqa Internasional Indonesia', 'IT Infrastructure & IT Support', 'Maret – Juni 2026', 'etiqa.png'],
  ['Kawan Kerja', 'Editor video', 'Maret – Mei 2025', 'kawan-kerja.png'],
];
export const schools = [
  ['Universitas Bani Saleh', 'S1 Teknik Informatika', 'Sedang ditempuh', 'bani-saleh-transparent.png'],
  ['SMA Negeri 71 Jakarta', 'Matematika & Ilmu Pengetahuan Alam', '2020–2023', 'sman71.webp'],
  ['SMP Negeri 135 Jakarta', 'Pendidikan menengah pertama', '2017–2020', 'smpn-135-transparent.png'],
];
export const activities = [
  ['HMTI Universitas Bani Saleh', 'Publikasi, dekorasi & dokumentasi', '', 'hmti-bani-saleh.png'],
  ['IPNU IPPNU Kota Bekasi', 'Media sosial & pengembangan web', '', ''],
  ['DPM Universitas Bani Saleh', 'Ketua Dewan Perwakilan Mahasiswa', '', 'dpm-bani-saleh.png'],
  ['Akademi Crypto', 'Dukungan acara · Crowd In Hall', '', 'akademi-crypto.jpg'],
  ['Fakultas Kedokteran Gigi UI', 'Perlengkapan & peralatan', '', 'fkg-ui.png'],
  ['PPJI', 'Perlengkapan & peralatan', '', 'ppji.png'],
];

function Background() {
  const frame = useCurrentFrame();
  return <AbsoluteFill className="og-world">
    <div className="og-glow" style={{transform: `translate(${Math.sin(frame/155)*88}px,${Math.cos(frame/188)*44}px)`}}/>
    <Img className="og-star og-star-left" src={staticFile('pearl-asterisk.png')} style={{transform: `rotate(${-17+frame*.047}deg)`}}/>
    <Img className="og-star og-star-right" src={staticFile('pearl-asterisk.png')} style={{transform: `rotate(${19-frame*.056}deg)`}}/>
  </AbsoluteFill>;
}

function Heading({children, subtitle}: {children: string; subtitle?: string}) {
  return <div className="og-heading"><h1>{children}</h1>{subtitle && <p>{subtitle}</p>}</div>;
}

function Gallery() {
  const frame = useCurrentFrame();
  const pageLength = 133;
  const page = Math.min(4, Math.floor(frame / pageLength));
  const local = frame - page * pageLength;
  const travel = page === 0 ? 0 : fade(local, 0, 27, accelerate);
  const offset = page === 0 ? 0 : lerp(offsetFor(page - 1), offsetFor(page), travel);
  const entry = fade(frame, 0, 25);
  const exit = fade(frame, 644, 21, accelerate);

  return <AbsoluteFill className="og-gallery" style={{opacity: entry * (1-exit), transform: `translateY(${(1-entry)*80-exit*90}px)`}}>
    <Heading subtitle="Website, aplikasi, sistem, dan desain visual">Galeri proyek</Heading>
    <div className="og-rail" style={{transform: `translateX(${-offset}px)`}}>
      {projects.map((project, index) => <div className="og-project og-glass" key={project.title}>
        <div className="og-preview">
          <Img src={staticFile(`projects/${project.image}.webp`)} style={{objectFit: project.contain ? 'contain' : 'cover', transform: `scale(${1+.028*Math.sin(frame/45+index)})`}}/>
        </div>
        <h2>{project.title}</h2>
        <p>{project.note}</p>
      </div>)}
    </div>
    <div className="og-gallery-footer">
      <div className="og-progress">{Array.from({length:5},(_,i)=><i key={i} className={i===page?'current':''}/>)}</div>
      <span>{String(page+1).padStart(2,'0')} / 05</span>
    </div>
    <div className="og-gallery-cursor" style={{transform: `translateX(${Math.sin(local/33)*25}px)`}}>
      <Cursor x={1501} y={760} size={84} angle={-13} press={Math.sin(Math.PI*fade(local,101,16))}/>
    </div>
  </AbsoluteFill>;
}

function PhoneGallery() {
  const frame = useCurrentFrame();
  const page = Math.min(6, Math.floor(frame / 95));
  const slide = page === 0 ? 0 : page - 1 + fade(frame % 95, 0, 19, accelerate);
  return <AbsoluteFill className="phone-gallery" style={{opacity:fade(frame,0,15)*(1-fade(frame,650,15))}}>
    <Heading subtitle="Website, aplikasi, sistem, dan desain visual">Galeri proyek</Heading>
    {Array.from({length:7}, (_,group) => Math.abs(group-slide) < 1.01 &&
      <div className="phone-pair" key={group} style={{transform:`translateX(${(group-slide)*1080}px)`}}>
        {projects.slice(group*2,group*2+2).map(project=><article className="og-glass" key={project.title}>
          <div className="phone-preview"><Img src={staticFile(`projects/${project.image}.webp`)} style={{objectFit:project.contain?'contain':'cover'}}/></div>
          <h2>{project.title}</h2><p>{project.note}</p>
        </article>)}
      </div>)}
    <div className="phone-progress">{Array.from({length:7},(_,i)=><i key={i} style={{opacity:i===page?1:.24}}/>)}</div>
  </AbsoluteFill>;
}

function Opening({portrait}: {portrait:boolean}) {
  const frame = useCurrentFrame();
  const lift = fade(frame,0,25);
  const swap = fade(frame,73,17,accelerate);
  const leave = fade(frame,185,37,accelerate);
  return <AbsoluteFill className="edition-open" style={{opacity:1-leave}}>
    <div style={{transform:`translateY(${(1-lift)*36}px)`}}>
      <span className="edition-byline">Jaelani Surya Saputra</span>
      <div className="edition-mask">
        <div style={{transform:`translateY(-${swap*50}%)`}}>
          <h1>Karya <em>pilihan.</em></h1><h1>Desain <em>&amp; teknologi.</em></h1>
        </div>
      </div>
      <span className="edition-rule" style={{transform:`scaleX(${lift})`}}/>
    </div>
    <div style={{opacity:fade(frame,120,24)}}><Cursor x={portrait?765:1420} y={portrait?1055:610} size={portrait?78:90} angle={-14} press={Math.sin(Math.PI*fade(frame,183,18))}/></div>
  </AbsoluteFill>;
}

function offsetFor(page: number) {
  return [0, 3, 6, 9, 11][page] * 505;
}

export function Records({title, rows, compact = false, polished = false}: {title: string; rows: string[][]; compact?: boolean; polished?: boolean}) {
  const frame = useCurrentFrame();
  return <div className="og-records og-glass" style={{transform: `perspective(1500px) translateX(${(1-fade(frame,0,24))*160}px) rotateY(${(1-fade(frame,0,24))*-12}deg)`, opacity: fade(frame,0,16)}}>
    <Heading>{title}</Heading>
    <div className={compact ? 'og-record-grid' : 'og-record-list'}>
      {rows.map(([organization,role,date,logo],index)=>{
        const entry = fade(frame, 5+index*6, 19);
        return <div className="og-record" key={organization} style={{opacity:entry, transform:`translateY(${(1-entry)*36}px)`}}>
          {polished ? <div className="og-logo">{logo ? <Img src={staticFile('projects/logo-tiles/'+logo.replace(/\.[^.]+$/,'.webp'))}/> : <span>IP</span>}</div> : logo && <div className="og-logo"><Img src={staticFile('projects/logos/'+logo)}/></div>}
          <div className="og-record-text"><h2>{organization}</h2><p>{role}</p></div>
          {date && <div className="og-date">{date}</div>}
        </div>;
      })}
    </div>
  </div>;
}

function Close() {
  const frame = useCurrentFrame();
  const {width,height} = useVideoConfig();
  const entry = fade(frame,0,25);
  return <AbsoluteFill className="og-close" style={{opacity:entry, transform:`scale(${.91+.09*entry})`}}>
    <div className="edition-close-title">Mari <em>berkolaborasi.</em></div>
    <p>jayszrs.my.id</p>
    <div className="og-end-cursor"><Cursor x={width*.77+22*(1-entry)} y={height*.56} size={79} angle={-13}/></div>
  </AbsoluteFill>;
}

export function OrangeGallery() {
  const {width,height} = useVideoConfig();
  const portrait = height > width;
  return <AbsoluteFill className={`film orange-gallery ${portrait?'edition-phone':''}`}>
    <FontReady/>
    <Background/>
    <Sequence durationInFrames={226} name="Pembuka">
      <Opening portrait={portrait}/>
    </Sequence>
    <Sequence from={209} durationInFrames={665} name="Galeri 14 proyek">{portrait?<PhoneGallery/>:<Gallery/>}</Sequence>
    <Sequence from={874} durationInFrames={166} name="Pengalaman kerja"><Records title="Pengalaman kerja" rows={employment}/></Sequence>
    <Sequence from={1040} durationInFrames={116} name="Pengalaman magang"><Records title="Pengalaman magang" rows={internships}/></Sequence>
    <Sequence from={1156} durationInFrames={151} name="Pendidikan"><Records title="Pendidikan" rows={schools}/></Sequence>
    <Sequence from={1307} durationInFrames={167} name="Organisasi & kegiatan sukarela"><Records compact title="Organisasi & kegiatan sukarela" rows={activities}/></Sequence>
    <Sequence from={1474} durationInFrames={146} name="Kontak"><Close/></Sequence>
    <Audio src={staticFile('projects/orange-gallery.m4a')}/>
  </AbsoluteFill>;
}

"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import SafeImage, { ImageUnavailable } from "./SafeImage";
import { profileDisplayImages } from "@/frontend/lib/profileImages";
import { mediaSource } from "@/frontend/lib/media";
import portraits from "@/frontend/lib/lanyard-portraits.json";
import useLanyardPhysics from "@/frontend/lib/useLanyardPhysics";

export default function LanyardCard({ profile }) {
  const images = useMemo(() => profileDisplayImages(profile), [profile]);
  const [failed, setFailed] = useState([]);
  const [index, setIndex] = useState(0);
  const available = images.filter((src) => !failed.includes(src));
  const current = available[index % Math.max(available.length, 1)];
  const stage = useRef(null);
  const badge = useRef(null);
  const rigging = useRef(null);
  const rope = useRef(null);
  const leftEdge = useRef(null);
  const rightEdge = useRef(null);
  const loop = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [failedCutouts, setFailedCutouts] = useState([]);
  const clipId = useId();
  const original = mediaSource(current || "");
  const portrait = failedCutouts.includes(original) ? original : portraits[original] || original;
  useEffect(() => { setFailed([]); setIndex(0); }, [images]);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(media.matches);
    const syncVisibility = () => setHidden(document.hidden);
    const syncDialog = () => setBlocked(document.documentElement.dataset.dialogOpen === "true" || document.documentElement.dataset.scrollActive === "true");
    syncMotion(); syncVisibility(); syncDialog();
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(stage.current);
    media.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    document.addEventListener("portfolio:dialogchange", syncDialog);
    document.addEventListener("portfolio:scrollactivity", syncDialog);
    return () => { observer.disconnect(); media.removeEventListener("change", syncMotion); document.removeEventListener("visibilitychange", syncVisibility); document.removeEventListener("portfolio:dialogchange", syncDialog); document.removeEventListener("portfolio:scrollactivity", syncDialog); };
  }, []);
  useLanyardPhysics({ stage, badge, rigging, rope, leftEdge, rightEdge, loop, enabled: visible && !hidden && !blocked, reduced, onDragChange: setDragging });
  const playing = !dragging && !hovered && !focused && !hidden && !blocked && visible && !reduced && available.length > 1;
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((value) => (value + 1) % available.length), 3000);
    return () => clearInterval(timer);
  }, [playing, available.length]);
  return (
    <div ref={stage} className="lanyard-stage" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <svg className="lanyard-rope" width="100%" height="100%" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${clipId}-rear`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#8a422c" />
            <stop offset=".25" stopColor="#41251e" />
            <stop offset=".58" stopColor="#6c3020" />
            <stop offset="1" stopColor="#251513" />
          </linearGradient>
          <linearGradient id={`${clipId}-face`} x1="1" y1="0" x2="0" y2="1">
            <stop stopColor="#a9482b" />
            <stop offset=".24" stopColor="#f46b3a" />
            <stop offset=".52" stopColor="#da4824" />
            <stop offset=".76" stopColor="#a5371d" />
            <stop offset="1" stopColor="#623125" />
          </linearGradient>
          <linearGradient id={`${clipId}-loop`} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#8a422c" />
            <stop offset=".34" stopColor="#9a563f" />
            <stop offset=".73" stopColor="#dc5b35" />
            <stop offset="1" stopColor="#a9482b" />
          </linearGradient>
        </defs>
        <g ref={rigging}>
          <path ref={rope} data-rope-centerline d="M250 0L250 180" stroke="none" />
          <path ref={leftEdge} className="lanyard-fabric lanyard-fabric--back" data-lanyard-strand="left" d="M208 0L250 220" stroke={`url(#${clipId}-rear)`} strokeWidth="16" />
          <path ref={rightEdge} className="lanyard-fabric" data-lanyard-strand="right" d="M292 0L250 220" stroke={`url(#${clipId}-face)`} strokeWidth="16" />
        </g>
        <path ref={loop} className="lanyard-loop" stroke={`url(#${clipId}-loop)`} strokeWidth="16" />
      </svg>
      <figure
        ref={badge}
        className="lanyard-badge"
        data-source-photo={original}
        tabIndex={0}
        aria-label="Kartu profil interaktif"
        aria-describedby={`${clipId}-help`}
      >
        <svg className="lanyard-clasp" viewBox="0 0 64 110" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id={clipId} x1="12" x2="52" y1="46" y2="91" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2c2a28" /><stop offset=".24" stopColor="#f4eee6" /><stop offset=".34" stopColor="#9d9891" />
              <stop offset=".58" stopColor="#5c5955" /><stop offset=".74" stopColor="#d5d0c5" /><stop offset=".89" stopColor="#514d48" /><stop offset="1" stopColor="#232221" />
            </linearGradient>
            <linearGradient id={`${clipId}-buckle`} x2="1" y1="0" y2="1">
              <stop stopColor="#433c38" /><stop offset=".18" stopColor="#26221f" /><stop offset=".8" stopColor="#141313" /><stop offset="1" stopColor="#2c2420" />
            </linearGradient>
          </defs>
          <path d="M19 1h26l-3 31-20 1Z" fill="#a54026" />
          <path d="M20 3v25m23-25v25M22 14h20m-20 3h20" stroke="#ee8f66" strokeWidth="1" opacity=".75" />
          <rect x="15" y="22" width="34" height="20" rx="5" fill={`url(#${clipId}-buckle)`} stroke="#56463f" />
          <path d="M19 26h26M19 38h26" stroke="#a69d92" opacity=".46" strokeWidth="1.2" />
          <rect x="27" y="42" width="10" height="14" rx="3" fill={`url(#${clipId})`} />
          <path d="M33 51c11 0 17 10 17 18v25c0 9-8 14-17 14S16 103 16 94V69c0-8 7-18 17-18Zm0 7c-6 0-10 5-10 11v24c0 5 4 8 10 8s10-3 10-8V69c0-6-4-11-10-11Z" fill={`url(#${clipId})`} fillRule="evenodd" stroke="#93857a" strokeWidth=".6" />
          <path d="M44 70v21l4-7V72Z" fill={`url(#${clipId})`} stroke="#242120" strokeWidth=".8" />
          <path d="M22 67c1-4 3-8 7-10M28 103h8" stroke="#fff7ec" strokeWidth="1.2" strokeLinecap="round" opacity=".75" />
        </svg>
        <div aria-hidden="true" className="badge-insert" />
        <div aria-hidden="true" className="lanyard-slot" />
        <div className="badge-print-header" data-no-translate>
          <img src="/icon.svg" width="24" height="24" alt="" aria-hidden="true" />
          <span>{profile.handle || profile.brandName}</span>
        </div>
        <div className={`badge-portrait ${portraits[original] && portrait !== original ? "badge-portrait--cutout" : "badge-portrait--original"} ${portrait.endsWith("conference-duo-cutout.png") ? "badge-portrait--duo" : ""}`}>
          {current ? <SafeImage key={portrait} src={portrait} alt={portrait.endsWith("conference-duo-cutout.png") ? `Foto ${profile.fullName} bersama Pak Narendra Wicaksono, keduanya berpose jempol` : `Foto ${profile.fullName}`} draggable={false} priority={index === 0} sizes="(max-width: 640px) 78vw, 320px" className="h-full w-full" imgClassName="lanyard-photo object-contain object-bottom" fallback={<ImageUnavailable />} onError={() => portraits[original] && portrait !== original ? setFailedCutouts((values) => [...values, original]) : setFailed((values) => [...values, current])} /> : <ImageUnavailable />}
        </div>
        <figcaption className="badge-identity">
          <p className="badge-name" data-no-translate>{profile.fullName}</p>
          <p className="badge-role">{profile.roles?.[0] || profile.role}</p>
        </figcaption>
        <div className="badge-print-footer" data-no-translate><span>jayszrs.my.id</span><span>{profile.location?.split(",")[0] || "Indonesia"}</span></div>
      </figure>
      <p id={`${clipId}-help`} className="lanyard-help">Tarik kartu, lalu lepaskan.<span className="sr-only"> Gunakan tombol panah untuk mengayun dan Home untuk mengatur ulang posisi.</span></p>
    </div>
  );
}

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
  const fabricCanvas = useRef(null);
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
  useLanyardPhysics({ stage, badge, rigging, rope, leftEdge, rightEdge, loop, fabricCanvas, enabled: visible && !hidden && !blocked, reduced, onDragChange: setDragging });
  const playing = !dragging && !hovered && !focused && !hidden && !blocked && visible && !reduced && available.length > 1;
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setIndex((value) => (value + 1) % available.length), 3000);
    return () => clearInterval(timer);
  }, [playing, available.length]);
  return (
    <div ref={stage} className="lanyard-stage" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={() => setFocused(true)} onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <canvas ref={fabricCanvas} className="lanyard-canvas" aria-hidden="true" />
      <svg className="lanyard-rope" width="100%" height="100%" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id={`${clipId}-rear`} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f5f4ef" />
            <stop offset=".3" stopColor="#e7e6e0" />
            <stop offset=".7" stopColor="#deddd8" />
            <stop offset="1" stopColor="#c5c4bf" />
          </linearGradient>
          <linearGradient id={`${clipId}-face`} x1="1" y1="0" x2="0" y2="1">
            <stop stopColor="#eeede9" />
            <stop offset=".3" stopColor="#dbdad5" />
            <stop offset=".7" stopColor="#eeede9" />
            <stop offset="1" stopColor="#b6b5af" />
          </linearGradient>
          <linearGradient id={`${clipId}-loop`} x1="0" y1="0" x2="1" y2="0">
            <stop stopColor="#e9e8e2" />
            <stop offset=".45" stopColor="#faf9f6" />
            <stop offset="1" stopColor="#e3e2dc" />
          </linearGradient>
        </defs>
        <g ref={rigging}>
          <path ref={rope} data-rope-centerline d="M250 0L250 180" stroke="none" />
          <path ref={leftEdge} className="lanyard-fabric lanyard-fabric--back" data-lanyard-strand="left" d="M208 0L250 220" stroke={`url(#${clipId}-rear)`} strokeWidth="16" />
          <path ref={rightEdge} className="lanyard-fabric" data-lanyard-strand="right" d="M292 0L250 220" stroke={`url(#${clipId}-face)`} strokeWidth="16" />
        </g>
        <path ref={loop} className="lanyard-loop" stroke={`url(#${clipId}-loop)`} strokeWidth="16" strokeLinecap="round" />
      </svg>
      <figure
        ref={badge}
        className="lanyard-badge"
        data-source-photo={original}
        tabIndex={0}
        aria-label="Kartu profil interaktif"
        aria-describedby={`${clipId}-help`}
      >
        <img className="lanyard-clasp" src="/lanyard-clasp.webp" width="288" height="512" alt="" aria-hidden="true" draggable={false} />
        <div aria-hidden="true" className="lanyard-slot" />
        <div className="badge-print-header" data-no-translate>
          <img src="/icon.svg" width="24" height="24" alt="" aria-hidden="true" />
          <span>{profile.handle || profile.brandName}</span>
        </div>
        <svg className="badge-traces" viewBox="0 0 300 430" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth=".8"><path d="M9 103h15l14 14v40M9 126h8l12 12v34M291 92h-13l-18 18v37M291 119h-8l-13 13v32M10 365h18l19-19h24M10 380h27l20-20h19M290 353h-19l-16-16h-27M290 369h-30l-17-17h-22" /><circle cx="38" cy="161" r="3" /><circle cx="29" cy="177" r="2" /><circle cx="260" cy="151" r="3" /><circle cx="270" cy="168" r="2" /><circle cx="75" cy="346" r="3" /><circle cx="225" cy="337" r="3" /></g></svg>
        <div className={`badge-portrait ${portraits[original] && portrait !== original ? "badge-portrait--cutout" : "badge-portrait--original"} ${portrait.endsWith("conference-duo-cutout.png") ? "badge-portrait--duo" : ""}`}>
          {current ? <SafeImage key={portrait} src={portrait} alt={portrait.endsWith("conference-duo-cutout.png") ? `Foto ${profile.fullName} bersama Pak Narendra Wicaksono, keduanya berpose jempol` : `Foto ${profile.fullName}`} draggable={false} priority={index === 0} sizes="(max-width: 640px) 78vw, 320px" className="h-full w-full" imgClassName="lanyard-photo object-contain object-bottom" fallback={<ImageUnavailable />} onError={() => portraits[original] && portrait !== original ? setFailedCutouts((values) => [...values, original]) : setFailed((values) => [...values, current])} /> : <ImageUnavailable />}
        </div>
        <figcaption className="badge-identity">
          <p className="badge-name" data-no-translate>{profile.fullName}</p>
          <p className="badge-role">{profile.roles?.[0] || profile.role}</p>
          <span className="badge-signature" data-no-translate>{profile.brandName || "jayszrs."}</span>
        </figcaption>
        <div className="badge-print-footer" data-no-translate><span>jayszrs.my.id</span><span>{profile.location?.split(",")[0] || "Indonesia"}</span></div>
      </figure>
      <p id={`${clipId}-help`} className="lanyard-help">Tarik kartu, lalu lepaskan.<span className="sr-only"> Gunakan tombol panah untuk mengayun dan Home untuk mengatur ulang posisi.</span></p>
    </div>
  );
}

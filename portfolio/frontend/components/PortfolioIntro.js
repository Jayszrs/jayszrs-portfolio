"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import styles from "./PortfolioIntro.module.css";

const filmBase = "/media/tur-portofolio";
const version = "white-orange-edit";
const portraitQuery = "(orientation: portrait)";
const mediaUrl = (portrait, extension) => `${filmBase}${portrait ? "-vertikal" : ""}.${extension}?v=${version}`;

export default function PortfolioIntro() {
  const dialog = useRef(null);
  const player = useRef(null);
  const [hydrated, setHydrated] = useState(false);
  const [needsSound, setNeedsSound] = useState(false);

  useEffect(() => {
    const modal = dialog.current;
    const video = player.current;
    const portrait = window.matchMedia(portraitQuery);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let generation = 0;
    let opener;
    let restoreTime = 0;

    async function play() {
      const current = ++generation;
      try {
        await video.play();
      } catch (error) {
        if (current !== generation || !modal.open) return;
        if (error.name !== "NotAllowedError" || video.muted) {
          modal.close();
          return;
        }
        video.muted = true;
        setNeedsSound(true);
        try { await video.play(); }
        catch { if (current === generation && modal.open) modal.close(); }
      }
    }
    function selectFilm(time = 0) {
      generation++;
      restoreTime = time;
      video.poster = mediaUrl(portrait.matches, "webp");
      video.src = mediaUrl(portrait.matches, "mp4");
      if (!document.hidden) void play();
    }
    function open() {
      if (modal.open) return;
      opener = document.activeElement;
      video.muted = false;
      setNeedsSound(false);
      modal.showModal();
      modal.focus({ preventScroll: true });
      selectFilm();
    }
    function closed() {
      if (modal.open) return;
      generation++;
      video.pause();
      if (opener?.isConnected && opener !== document.body) opener.focus({ preventScroll: true });
      else document.getElementById("beranda")?.focus({ preventScroll: true });
    }
    function orient() { if (modal.open) selectFilm(video.currentTime || restoreTime); }
    function seek() {
      if (restoreTime > 0 && Number.isFinite(video.duration)) video.currentTime = Math.min(restoreTime, video.duration);
      restoreTime = 0;
    }
    function visibility() {
      if (!modal.open) return;
      if (document.hidden) { generation++; video.pause(); }
      else void play();
    }
    function motionChange() { if (reduced.matches && modal.open) modal.close(); }
    modal.addEventListener("close", closed);
    video.addEventListener("loadedmetadata", seek);
    portrait.addEventListener("change", orient);
    reduced.addEventListener("change", motionChange);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("portfolio:play-film", open);
    if (!location.hash && !reduced.matches) open();
    setHydrated(true);
    return () => {
      generation++;
      window.removeEventListener("portfolio:play-film", open);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", motionChange);
      portrait.removeEventListener("change", orient);
      video.removeEventListener("loadedmetadata", seek);
      modal.removeEventListener("close", closed);
      video.pause();
      if (modal.open) modal.close();
    };
  }, []);

  return (
    <>
      {!hydrated && <div className={styles.firstFrame} aria-hidden="true" />}
      <dialog ref={dialog} className={styles.cinema} aria-label="Film pembuka portofolio" lang="id">
        <button type="button" className={styles.screen} aria-label="Lewati film dan buka portofolio" onClick={() => dialog.current.close()}>
          <video ref={player} playsInline preload="none" disablePictureInPicture
            onEnded={() => dialog.current?.close()} onError={() => { if (dialog.current?.open) dialog.current.close(); }}
            onVolumeChange={(event) => setNeedsSound(event.currentTarget.muted)} />
          <span className={styles.skip} aria-hidden="true">Lewati film <span>↵</span></span>
        </button>
        {needsSound && <button type="button" className={styles.sound} onClick={() => {
          player.current.muted = false;
          if (player.current.paused) void player.current.play().catch(() => dialog.current?.close());
        }}><Volume2 size={15} aria-hidden="true" /> Aktifkan suara</button>}
      </dialog>
    </>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Maximize, Pause, Play, Volume2, VolumeX } from "lucide-react";
import styles from "./PortfolioIntro.module.css";

const filmUrl = "/media/tur-portofolio.mp4?v=orange-gallery";
const posterUrl = "/media/tur-portofolio.webp?v=orange-gallery";

export default function PortfolioIntro() {
  const section = useRef(null);
  const player = useRef(null);
  const autoplayPending = useRef(false);
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const video = player.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    setFullscreen(Boolean((document.fullscreenEnabled && section.current.requestFullscreen) || video.webkitEnterFullscreen));
    let mayAutoplay = !window.location.hash && !motion.matches;
    let visible = false;
    let disposed = false;

    async function tryAutoplay() {
      if (!mayAutoplay || !visible || document.hidden) return;
      mayAutoplay = false;
      autoplayPending.current = true;
      try {
        await video.play();
      } catch (error) {
        if (error.name !== "NotAllowedError" || disposed || !autoplayPending.current || !visible || document.hidden || motion.matches) return;
        video.muted = true;
        await video.play().catch(() => {});
      } finally {
        autoplayPending.current = false;
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (entry.intersectionRatio < 0.25) {
        autoplayPending.current = false;
        video.pause();
      } else if (entry.intersectionRatio >= 0.5) {
        void tryAutoplay();
      }
    }, { threshold: [0, 0.25, 0.5] });
    const onVisibility = () => {
      if (document.hidden) {
        autoplayPending.current = false;
        video.pause();
      } else {
        void tryAutoplay();
      }
    };
    const onMotion = () => {
      if (!motion.matches) return;
      mayAutoplay = false;
      autoplayPending.current = false;
      video.pause();
    };
    const onFullscreen = () => setExpanded(document.fullscreenElement === section.current);

    observer.observe(video);
    document.addEventListener("visibilitychange", onVisibility);
    document.addEventListener("fullscreenchange", onFullscreen);
    motion.addEventListener("change", onMotion);
    return () => {
      disposed = true;
      autoplayPending.current = false;
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      document.removeEventListener("fullscreenchange", onFullscreen);
      motion.removeEventListener("change", onMotion);
      video.pause();
    };
  }, []);

  function togglePlayback() {
    const video = player.current;
    autoplayPending.current = false;
    if (video.paused) {
      if (video.ended) video.currentTime = 0;
      void video.play().catch(() => {});
    } else {
      video.pause();
    }
  }

  function toggleSound() {
    const video = player.current;
    autoplayPending.current = false;
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = 1;
      if (video.ended) video.currentTime = 0;
      if (video.paused) void video.play().catch(() => {});
    } else {
      video.muted = true;
    }
  }

  function openFullscreen() {
    const video = player.current;
    if (document.fullscreenElement === section.current) {
      void document.exitFullscreen().catch(() => {});
    } else if (document.fullscreenEnabled && section.current.requestFullscreen) {
      void section.current.requestFullscreen().catch(() => {});
    } else {
      video.webkitEnterFullscreen?.();
    }
  }

  function pauseForNavigation() {
    autoplayPending.current = false;
    player.current.pause();
  }

  return (
    <section ref={section} aria-label="Video pembuka portofolio" className={styles.hero}>
      <video
        ref={player}
        src={filmUrl}
        poster={posterUrl}
        width="1920"
        height="1080"
        className={styles.video}
        playsInline
        preload="metadata"
        aria-label="Galeri proyek, pengalaman kerja dan magang, serta pendidikan Jaelani"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted || event.currentTarget.volume === 0)}
        onError={() => setFailed(true)}
      >
        <a href={filmUrl}>Buka video portofolio</a>
      </video>
      <div className={styles.controls}>
        <div className={styles.playback}>
          {failed ? <a className={styles.control} href={filmUrl}>Buka video</a> : (
            <>
              <button className={styles.control} type="button" onClick={togglePlayback} aria-label={playing ? "Jeda video" : "Putar video"}>
                {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
              </button>
              <button className={styles.control} type="button" onClick={toggleSound}>
                {muted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}
                {muted ? "Aktifkan suara" : "Matikan suara"}
              </button>
              {fullscreen && (
                <button className={styles.control} type="button" onClick={openFullscreen} aria-label={expanded ? "Keluar dari layar penuh" : "Layar penuh"}>
                  <Maximize size={17} aria-hidden="true" />
                </button>
              )}
            </>
          )}
        </div>
        {!expanded && <a className={styles.explore} href="#beranda" onClick={pauseForNavigation}>Jelajahi portofolio <ArrowDown size={17} aria-hidden="true" /></a>}
      </div>
    </section>
  );
}

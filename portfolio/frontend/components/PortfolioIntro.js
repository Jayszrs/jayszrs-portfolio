"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";

const filmUrl = "/media/tur-portofolio.mp4?v=reference54";

export default function PortfolioIntro() {
  const player = useRef(null);
  const [muted, setMuted] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = player.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let mayAutoplay = !window.location.hash && !motion.matches;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= 0.5 && mayAutoplay && !document.hidden) {
        mayAutoplay = false;
        video.play().catch(() => {});
      } else if (!entry.isIntersecting) {
        video.pause();
      }
    }, { threshold: [0, 0.5] });
    const onVisibility = () => { if (document.hidden) video.pause(); };
    const onMotion = () => {
      if (motion.matches) {
        mayAutoplay = false;
        video.pause();
      }
    };

    observer.observe(video);
    document.addEventListener("visibilitychange", onVisibility);
    motion.addEventListener("change", onMotion);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      motion.removeEventListener("change", onMotion);
      video.pause();
    };
  }, []);

  function toggleSound() {
    const video = player.current;
    if (video.muted || video.volume === 0) {
      video.muted = false;
      if (video.volume === 0) video.volume = 1;
      if (video.paused) video.play().catch(() => {});
    } else {
      video.muted = true;
    }
  }

  return (
    <section aria-label="Tur portofolio Jaelani" className="section-pad pb-4 pt-24 sm:pt-28">
      <figure className="mx-auto max-w-5xl">
        <video
          ref={player}
          src={filmUrl}
          poster="/media/tur-portofolio.webp?v=reference54"
          width="1920"
          height="1080"
          className="block aspect-video w-full rounded-xl border border-neutral-500/40 bg-neutral-950 sm:rounded-2xl"
          controls
          playsInline
          muted={muted}
          preload="metadata"
          aria-label="Tur proyek, pengalaman, keahlian, pencapaian, dan layanan Jaelani"
          onVolumeChange={(event) => setMuted(event.currentTarget.muted || event.currentTarget.volume === 0)}
          onError={() => setFailed(true)}
        >
          <a href={filmUrl}>Buka video tur portofolio</a>
        </video>
        <figcaption className="flex items-center justify-between gap-3 py-2 text-sm text-ink">
          <span>Tur portofolio <span className="ml-2 tabular-nums text-muted">0:54</span></span>
          {failed ? <a href={filmUrl} className="underline">Buka file video</a> : (
            <button type="button" onClick={toggleSound} className="glass-pill inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-medium">
              {muted ? <VolumeX size={17} aria-hidden="true" /> : <Volume2 size={17} aria-hidden="true" />}
              {muted ? "Aktifkan suara" : "Matikan suara"}
            </button>
          )}
        </figcaption>
      </figure>
    </section>
  );
}

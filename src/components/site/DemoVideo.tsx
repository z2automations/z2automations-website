import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

/**
 * Demo call video: portrait cut on phones, 16:9 elsewhere. Starts by itself;
 * with sound if the browser allows it, otherwise muted.
 */
export function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // Chosen here, not in the markup, so only one of the two files is downloaded.
    const file = window.matchMedia?.("(max-width: 767px)").matches
      ? "/demo-call-portrait"
      : "/demo-call";
    video.poster = `${file}-poster.jpg`;
    video.src = `${file}.mp4`;
    video.play()?.catch(() => {
      video.muted = true;
      setMuted(true);
      video.play()?.catch(() => {});
    });
  }, []);

  function unmute() {
    const video = ref.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    video.play()?.catch(() => {});
  }

  return (
    <div className="relative mx-auto max-w-sm md:max-w-none">
      <video
        ref={ref}
        className="aspect-[9/16] w-full rounded-[2rem] bg-claret-deep shadow-lift md:aspect-video"
        controls
        playsInline
        preload="auto"
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        aria-label="Demo call: our AI voice agent books an appointment"
      />
      {muted && (
        <button
          type="button"
          onClick={unmute}
          className="absolute right-4 top-[12%] flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-claret-deep shadow-glow md:top-4"
        >
          <Volume2 className="size-4" /> Tap for sound
        </button>
      )}
    </div>
  );
}

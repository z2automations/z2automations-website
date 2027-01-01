import { useEffect, useRef, useState } from "react";
import { Volume2 } from "lucide-react";

/** Demo call video. Starts by itself; with sound if the browser allows it, otherwise muted. */
export function DemoVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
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
    <div className="relative">
      <video
        ref={ref}
        className="aspect-video w-full rounded-[2rem] bg-claret-deep shadow-lift"
        src="/demo-call.mp4"
        poster="/demo-call-poster.jpg"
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
          className="absolute right-4 top-4 flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-sm font-semibold text-claret-deep shadow-glow"
        >
          <Volume2 className="size-4" /> Tap for sound
        </button>
      )}
    </div>
  );
}

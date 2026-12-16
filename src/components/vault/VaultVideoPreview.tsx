import { useEffect, useRef, useState } from "react";

// Video posters load eagerly even with preload="none". Attach both URLs only
// when the card approaches the viewport, including inside the cover picker.
export function VaultVideoPreview({
  src,
  poster,
  playOnHover = false,
}: {
  src: string;
  poster?: string;
  playOnHover?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (typeof IntersectionObserver === "undefined") {
      setNear(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setNear(true);
      },
      { rootMargin: "400px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={near && src ? src : undefined}
      poster={near ? poster : undefined}
      muted
      loop
      playsInline
      preload={poster ? "none" : "metadata"}
      className="w-full h-full object-cover"
      onMouseEnter={
        playOnHover ? (event) => void event.currentTarget.play().catch(() => {}) : undefined
      }
      onMouseLeave={
        playOnHover
          ? (event) => {
              event.currentTarget.pause();
              if (event.currentTarget.readyState) event.currentTarget.currentTime = 0;
            }
          : undefined
      }
    />
  );
}

import { useEffect, useRef } from "react";

/**
 * Pure cinematic live wallpaper for the desktop home only.
 * Base image always visible. Reveal image shows under a soft radial
 * cursor mask. Listens on window so it never blocks icons / windows / dock.
 * pointer-events: none on the entire layer — zero overlap with OS UI.
 */
export function LiveWallpaper() {
  const revealRef = useRef<HTMLDivElement>(null);
  const raw = useRef({ x: 0.62, y: 0.42 });
  const smooth = useRef({ x: 0.62, y: 0.42 });
  const raf = useRef(0);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reveal = revealRef.current;
    if (!reveal) return;

    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    const radius = isCoarse ? "min(58vw, 240px)" : "340px";
    reveal.style.setProperty("--radius", radius);
    reveal.style.setProperty("--x", "62%");
    reveal.style.setProperty("--y", "42%");

    const loop = () => {
      const factor = reduced.current ? 1 : 0.1;
      smooth.current.x += (raw.current.x - smooth.current.x) * factor;
      smooth.current.y += (raw.current.y - smooth.current.y) * factor;
      reveal.style.setProperty("--x", `${smooth.current.x * 100}%`);
      reveal.style.setProperty("--y", `${smooth.current.y * 100}%`);
      raf.current = requestAnimationFrame(loop);
    };
    raf.current = requestAnimationFrame(loop);

    const onPointerMove = (e: PointerEvent) => {
      raw.current.x = e.clientX / window.innerWidth;
      raw.current.y = e.clientY / window.innerHeight;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(raf.current);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  const layerStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };

  return (
    <div
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
      style={{ background: "#000" }}
    >
      {/* Base — always visible */}
      <div
        className="wallpaper-drift"
        style={{
          ...layerStyle,
          backgroundImage: "url(/images/Base_image.png)",
          zIndex: 0,
        }}
      />

      {/* Reveal — masked to cursor */}
      <div
        ref={revealRef}
        style={{
          ...layerStyle,
          backgroundImage: "url(/images/Reveal_image.png)",
          zIndex: 1,
          WebkitMaskImage:
            "radial-gradient(circle var(--radius) at var(--x) var(--y), #000 0%, #000 35%, rgba(0,0,0,0.8) 55%, rgba(0,0,0,0.45) 70%, rgba(0,0,0,0.12) 85%, transparent 100%)",
          maskImage:
            "radial-gradient(circle var(--radius) at var(--x) var(--y), #000 0%, #000 35%, rgba(0,0,0,0.8) 55%, rgba(0,0,0,0.45) 70%, rgba(0,0,0,0.12) 85%, transparent 100%)",
        }}
      />
    </div>
  );
}

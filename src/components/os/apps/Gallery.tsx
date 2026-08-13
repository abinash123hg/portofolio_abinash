import { useEffect, useRef } from "react";
import gsap from "gsap";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import g1 from "@/assets/gallery-1.jpg";
import g2 from "@/assets/gallery-2.jpg";
import g3 from "@/assets/gallery-3.jpg";
import { useApplicationStore } from "@/store/useApplicationStore";

export const IMAGES = [
  { src: g1, alt: "Abstract blue and violet portfolio visual" },
  { src: g2, alt: "Data analysis dashboard visual for CSV Intelligence" },
  { src: g3, alt: "Neural network graph visual for deep learning work" },
];

export function Gallery() {
  const setViewer = useApplicationStore((s) => s.setViewer);
  return (
    <div className="space-y-4 p-6">
      <div>
        <h2 className="text-xl font-bold text-os-fg">Gallery</h2>
        <p className="text-sm text-os-muted">Original visuals from my AI/ML work. Click an image to enlarge.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {IMAGES.map((img, i) => (
          <button
            key={img.src}
            onClick={() => setViewer({ open: true, index: i })}
            className="overflow-hidden rounded-xl border border-os-line transition-transform hover:-translate-y-0.5"
          >
            <img src={img.src} alt={img.alt} loading="lazy" width={1280} height={800} className="h-40 w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function ImageViewer() {
  const { viewer, setViewer } = useApplicationStore();
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!viewer.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setViewer({ open: false, index: viewer.index });
      if (e.key === "ArrowRight") setViewer({ open: true, index: (viewer.index + 1) % IMAGES.length });
      if (e.key === "ArrowLeft") setViewer({ open: true, index: (viewer.index + IMAGES.length - 1) % IMAGES.length });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [viewer, setViewer]);

  useEffect(() => {
    if (!viewer.open || !root.current) return;
    const anim = gsap.fromTo(root.current, { opacity: 0, scale: 0.96 }, { opacity: 1, scale: 1, duration: 0.3, ease: "power3.out" });
    return () => {
      anim.kill();
    };
  }, [viewer.open]);

  if (!viewer.open) return null;
  const img = IMAGES[viewer.index] ?? IMAGES[0]!;

  return (
    <div
      ref={root}
      role="dialog"
      aria-label="Image viewer"
      className="fixed inset-0 z-[9600] flex items-center justify-center bg-slate-950/85 p-6 backdrop-blur"
      onClick={() => setViewer({ open: false, index: viewer.index })}
    >
      <button
        aria-label="Close image viewer"
        onClick={() => setViewer({ open: false, index: viewer.index })}
        className="absolute top-4 right-4 grid h-9 w-9 place-items-center rounded-full bg-white/15 text-white"
      >
        <X className="h-5 w-5" />
      </button>
      <button
        aria-label="Previous image"
        onClick={(e) => {
          e.stopPropagation();
          setViewer({ open: true, index: (viewer.index + IMAGES.length - 1) % IMAGES.length });
        }}
        className="absolute left-3 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <img
        src={img.src}
        alt={img.alt}
        width={1280}
        height={800}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[80vh] w-auto max-w-full rounded-xl shadow-2xl"
      />
      <button
        aria-label="Next image"
        onClick={(e) => {
          e.stopPropagation();
          setViewer({ open: true, index: (viewer.index + 1) % IMAGES.length });
        }}
        className="absolute right-3 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}

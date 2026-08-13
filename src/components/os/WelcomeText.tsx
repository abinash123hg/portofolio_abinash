import { useEffect, useRef } from "react";
import gsap from "gsap";
import { PROFILE } from "@/constants/portfolio";

export function WelcomeText() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".welcome-line", { opacity: 0, y: 24, duration: 0.9, ease: "power3.out", stagger: 0.12, delay: 0.2 });
      gsap.from(".welcome-letter", {
        opacity: 0,
        y: 30,
        scale: 0.94,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.035,
        delay: 0.45,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="pointer-events-none absolute inset-x-0 top-[26%] z-[2] px-6 text-center select-none">
      <p className="welcome-line text-base font-medium tracking-tight text-white/75 sm:text-xl">
        Hey, welcome to Abinash's
      </p>
      <h1 className="mt-1 flex justify-center text-white" aria-label="portfolio">
        {"portfolio".split("").map((c, i) => (
          <span
            key={i}
            className="welcome-letter font-display text-6xl leading-none italic sm:text-8xl lg:text-[8.5rem]"
            style={{ textShadow: "0 12px 40px rgba(2,6,23,0.55)" }}
          >
            {c}
          </span>
        ))}
      </h1>
      <p className="welcome-line mt-4 text-xs tracking-[0.28em] text-white/60 uppercase sm:text-sm">
        {PROFILE.year} · B.Tech AI &amp; Machine Learning
      </p>
    </div>
  );
}

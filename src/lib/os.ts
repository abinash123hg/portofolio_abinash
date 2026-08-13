import { useEffect, useState } from "react";
import type { WallpaperId } from "@/constants/portfolio";

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

export function useClock() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const t = setInterval(() => setNow(new Date()), 15_000);
    return () => clearInterval(t);
  }, []);
  return now;
}

export function useReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}

export function useHydrated() {
  const [h, setH] = useState(false);
  useEffect(() => setH(true), []);
  return h;
}

/** Premium Mac-style wallpapers — background only */
export const WALLPAPER_STYLES: Record<WallpaperId, string> = {
  cinematic:
    "radial-gradient(120% 90% at 18% 12%, #1e3a8a 0%, transparent 55%), radial-gradient(100% 80% at 88% 18%, #4c1d95 0%, transparent 58%), radial-gradient(110% 100% at 55% 100%, #0c4a6e 0%, transparent 50%), linear-gradient(165deg, #020617 0%, #0b1220 42%, #030712 100%)",
  violet:
    "radial-gradient(90% 70% at 82% 12%, #6d28d9 0%, transparent 58%), radial-gradient(120% 100% at 12% 88%, #1d4ed8 0%, transparent 58%), linear-gradient(145deg, #0b0620 0%, #131046 50%, #05030f 100%)",
  navy:
    "radial-gradient(100% 80% at 50% 0%, #1e3a5f 0%, transparent 55%), linear-gradient(180deg, #060b16 0%, #0a1424 55%, #04070d 100%)",
  cyan:
    "radial-gradient(90% 80% at 18% 12%, #0e7490 0%, transparent 52%), radial-gradient(90% 80% at 92% 78%, #1d4ed8 0%, transparent 52%), linear-gradient(150deg, #041420 0%, #062033 55%, #020a12 100%)",
  wave:
    "conic-gradient(from 210deg at 50% 115%, #1e40af 0deg, #0e7490 95deg, #4c1d95 210deg, #0f172a 320deg), linear-gradient(#020617, #020617)",
};

export function openExternal(url: string) {
  window.open(url, "_blank", "noopener,noreferrer");
}

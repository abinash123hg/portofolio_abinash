import { useEffect } from "react";
import { Desktop } from "./Desktop";
import { MobileOS } from "../mobile/MobileOS";
import { useApplicationStore, type Theme } from "@/store/useApplicationStore";
import { useHydrated, useMediaQuery } from "@/lib/os";
import type { WallpaperId } from "@/constants/portfolio";

function useThemeSync() {
  const { theme, setTheme } = useApplicationStore();
  const setWallpaper = useApplicationStore((s) => s.setWallpaper);

  useEffect(() => {
    const savedTheme = localStorage.getItem("as-theme") as Theme | null;
    const savedWall = localStorage.getItem("as-wallpaper") as WallpaperId | null;
    if (savedTheme) setTheme(savedTheme);
    if (savedWall) setWallpaper(savedWall);
  }, [setTheme, setWallpaper]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      const dark = theme === "dark" || (theme === "system" && media.matches);
      document.documentElement.classList.toggle("dark", dark);
    };
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [theme]);
}

function useShortcuts() {
  const { setSpotlight, spotlightOpen, activeId, closeApplication, openApplication, viewer, setViewer } =
    useApplicationStore();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlight(!spotlightOpen);
        return;
      }
      if (mod && e.shiftKey && e.key.toLowerCase() === "t") {
        e.preventDefault();
        openApplication("terminal");
        return;
      }
      if (mod && e.shiftKey && e.key.toLowerCase() === "p") {
        e.preventDefault();
        openApplication("projects");
        return;
      }
      if (e.key === "Escape") {
        if (viewer.open) return setViewer({ open: false, index: viewer.index });
        if (spotlightOpen) return setSpotlight(false);
        if (activeId) closeApplication(activeId);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setSpotlight, spotlightOpen, activeId, closeApplication, openApplication, viewer, setViewer]);
}

export function PortfolioOS() {
  const hydrated = useHydrated();
  const isMobile = useMediaQuery("(max-width: 767px)");
  useThemeSync();
  useShortcuts();

  if (!hydrated) {
    return (
      <div className="grid h-screen w-full place-items-center bg-slate-950 text-white">
        <p className="text-sm tracking-[0.3em] uppercase opacity-70">Booting portfolio…</p>
      </div>
    );
  }

  return isMobile ? <MobileOS /> : <Desktop />;
}

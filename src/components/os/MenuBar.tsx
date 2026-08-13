"use client";

import { useState, useEffect } from "react";
import { Search, Wifi, Battery, Moon, Sun } from "lucide-react";
import { useApplicationStore } from "@/store/useApplicationStore";
import { useClock } from "@/lib/os";
import { PROFILE } from "@/constants/portfolio";

export function MenuBar() {
  const openApplication = useApplicationStore((s) => s.openApplication);
  const setSpotlight = useApplicationStore((s) => s.setSpotlight);
  const theme = useApplicationStore((s) => s.theme);
  const setTheme = useApplicationStore((s) => s.setTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const now = useClock();

  const timeStr = now
    ? now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true })
    : "";
  const dateStr = now
    ? now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })
    : "";

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
  };

  return (
    <div className="absolute top-0 left-0 right-0 z-50 flex h-8 items-center justify-between px-3 text-[12px] font-medium text-white/90 select-none bg-black/30 backdrop-blur-xl border-b border-white/5">
      <div className="flex items-center gap-3 relative">
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          className="font-semibold tracking-tight hover:text-white px-1"
        >
          Abinash&apos;s Portfolio
        </button>

        {menuOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
            <div className="absolute top-7 left-0 z-50 w-52 rounded-lg bg-black/85 backdrop-blur-xl border border-white/10 py-1.5 shadow-2xl text-[12px]">
              <button
                type="button"
                className="w-full text-left px-3 py-1.5 hover:bg-white/10"
                onClick={() => {
                  openApplication("about");
                  setMenuOpen(false);
                }}
              >
                About {PROFILE.name.split(" ")[0]}
              </button>
              <button
                type="button"
                className="w-full text-left px-3 py-1.5 hover:bg-white/10"
                onClick={() => {
                  openApplication("projects");
                  setMenuOpen(false);
                }}
              >
                Projects
              </button>
              <button
                type="button"
                className="w-full text-left px-3 py-1.5 hover:bg-white/10"
                onClick={() => {
                  openApplication("resume");
                  setMenuOpen(false);
                }}
              >
                Resume
              </button>
              <button
                type="button"
                className="w-full text-left px-3 py-1.5 hover:bg-white/10"
                onClick={() => {
                  openApplication("contact");
                  setMenuOpen(false);
                }}
              >
                Contact
              </button>
              <div className="h-px bg-white/10 my-1" />
              <button
                type="button"
                className="w-full text-left px-3 py-1.5 hover:bg-white/10"
                onClick={() => {
                  openApplication("settings");
                  setMenuOpen(false);
                }}
              >
                Settings…
              </button>
            </div>
          </>
        )}

        <button type="button" className="hidden sm:inline text-white/60 hover:text-white" onClick={() => openApplication("projects")}>
          Projects
        </button>
        <button type="button" className="hidden sm:inline text-white/60 hover:text-white" onClick={() => openApplication("about")}>
          About
        </button>
        <button type="button" className="hidden sm:inline text-white/60 hover:text-white" onClick={() => openApplication("resume")}>
          Resume
        </button>
        <button type="button" className="hidden sm:inline text-white/60 hover:text-white" onClick={() => openApplication("contact")}>
          Contact
        </button>
      </div>

      <div className="flex items-center gap-3 text-white/70">
        <button type="button" onClick={() => setSpotlight(true)} className="hover:text-white" aria-label="Search">
          <Search className="h-3.5 w-3.5 opacity-80" />
        </button>
        <button type="button" onClick={toggleTheme} className="hover:text-white" aria-label="Toggle theme">
          {theme === "dark" ? <Sun className="h-3.5 w-3.5 opacity-80" /> : <Moon className="h-3.5 w-3.5 opacity-80" />}
        </button>
        <Wifi className="h-3.5 w-3.5 opacity-70 hidden sm:block" />
        <div className="hidden sm:flex items-center gap-1">
          <Battery className="h-3.5 w-3.5 opacity-70" />
          <span className="text-[11px]">100%</span>
        </div>
        <span className="tabular-nums text-white/90 min-w-[4.5rem] text-right">
          <span className="hidden sm:inline text-white/50 mr-2">{dateStr}</span>
          {timeStr}
        </span>
      </div>
    </div>
  );
}

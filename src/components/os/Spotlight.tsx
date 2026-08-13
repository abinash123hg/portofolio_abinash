import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { Search, CornerDownLeft } from "lucide-react";
import { useApplicationStore, type AppId } from "@/store/useApplicationStore";
import { PROJECTS, PROFILE } from "@/constants/portfolio";
import { openExternal } from "@/lib/os";

type Entry = { label: string; hint: string; run: () => void };

export function Spotlight() {
  const { spotlightOpen, setSpotlight, openApplication } = useApplicationStore();
  const [q, setQ] = useState("");
  const [index, setIndex] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  const entries = useMemo<Entry[]>(() => {
    const app = (id: AppId, label: string, hint: string): Entry => ({
      label,
      hint,
      run: () => openApplication(id),
    });
    return [
      app("projects", "Projects", "Application"),
      app("about", "About Me", "Application"),
      app("skills", "Skills", "Application"),
      app("resume", "Resume", "Application"),
      app("contact", "Contact", "Application"),
      app("terminal", "Terminal", "Application"),
      app("finder", "Finder", "Application"),
      app("safari", "Safari", "Application"),
      app("gallery", "Gallery", "Application"),
      app("settings", "System Settings", "Application"),
      ...PROJECTS.map<Entry>((p) => ({
        label: p.name,
        hint: p.category,
        run: () => openApplication("project-detail", { title: p.name, payload: p.id }),
      })),
      { label: "GitHub", hint: "External link", run: () => openExternal(PROFILE.github) },
      { label: "ORCID", hint: "External link", run: () => openExternal(PROFILE.orcid) },
      { label: "Email Abinash", hint: PROFILE.email, run: () => openExternal(`mailto:${PROFILE.email}`) },
    ];
  }, [openApplication]);

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return entries.slice(0, 7);
    return entries.filter((e) => (e.label + e.hint).toLowerCase().includes(term)).slice(0, 8);
  }, [q, entries]);

  useEffect(() => {
    if (!spotlightOpen) return;
    setQ("");
    setIndex(0);
    const t = setTimeout(() => input.current?.focus(), 30);
    const ctx = gsap.context(() => {
      gsap.fromTo(".spotlight-panel", { opacity: 0, y: -14, scale: 0.97 }, { opacity: 1, y: 0, scale: 1, duration: 0.28, ease: "power3.out" });
    }, panel);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [spotlightOpen]);

  if (!spotlightOpen) return null;

  return (
    <div
      ref={panel}
      className="fixed inset-0 z-[9500] flex items-start justify-center bg-slate-950/40 px-4 pt-[18vh] backdrop-blur-sm"
      onClick={() => setSpotlight(false)}
    >
      <div
        className="spotlight-panel os-panel w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-os-line px-4 py-3">
          <Search className="h-5 w-5 shrink-0 text-os-muted" />
          <input
            ref={input}
            value={q}
            aria-label="Spotlight search"
            placeholder="Search projects, apps, links…"
            onChange={(e) => {
              setQ(e.target.value);
              setIndex(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") setIndex((i) => Math.min(i + 1, results.length - 1));
              if (e.key === "ArrowUp") setIndex((i) => Math.max(i - 1, 0));
              if (e.key === "Enter" && results[index]) {
                results[index].run();
                setSpotlight(false);
              }
            }}
            className="min-w-0 flex-1 bg-transparent text-lg text-os-fg outline-none placeholder:text-os-muted"
          />
        </div>
        <ul className="max-h-72 overflow-y-auto p-2">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-os-muted">No results</li>}
          {results.map((r, i) => (
            <li key={r.label}>
              <button
                onMouseEnter={() => setIndex(i)}
                onClick={() => {
                  r.run();
                  setSpotlight(false);
                }}
                className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left ${
                  i === index ? "bg-sky-500 text-white" : "text-os-fg"
                }`}
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">{r.label}</span>
                  <span className={`block truncate text-xs ${i === index ? "text-white/75" : "text-os-muted"}`}>
                    {r.hint}
                  </span>
                </span>
                {i === index && <CornerDownLeft className="h-4 w-4 shrink-0" />}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

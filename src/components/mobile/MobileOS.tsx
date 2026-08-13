import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ChevronLeft, Wifi, BatteryFull, Signal } from "lucide-react";
import { DOCK_APPS, DESKTOP_ITEMS } from "@/constants/applications";
import { useApplicationStore, APP_TITLES, type AppId } from "@/store/useApplicationStore";
import { renderApp } from "../os/apps";
import { ImageViewer } from "../os/apps/Gallery";
import { PROFILE } from "@/constants/portfolio";
import { WALLPAPER_STYLES, useClock } from "@/lib/os";

const HOME_APPS: AppId[] = ["projects", "about", "skills", "resume", "gallery", "safari", "terminal", "contact"];

export function MobileOS() {
  const [active, setActive] = useState<AppId | null>(null);
  const [payload, setPayload] = useState<string | null>(null);
  const wallpaper = useApplicationStore((s) => s.wallpaper);
  const windows = useApplicationStore((s) => s.windows);
  const now = useClock();
  const page = useRef<HTMLDivElement>(null);

  // Mirror store-driven opens (spotlight, in-app links) into the mobile view.
  useEffect(() => {
    const last = Object.values(windows).sort((a, b) => b.zIndex - a.zIndex)[0];
    if (last) {
      setActive(last.id);
      setPayload(last.payload ?? null);
    }
  }, [windows]);

  useEffect(() => {
    if (!page.current) return;
    const anim = gsap.fromTo(
      page.current,
      { opacity: 0, y: active ? 22 : -12 },
      { opacity: 1, y: 0, duration: 0.32, ease: "power3.out" },
    );
    return () => {
      anim.kill();
    };
  }, [active]);

  const icons = [...DESKTOP_ITEMS.filter((i) => HOME_APPS.includes(i.id)), ...DOCK_APPS.filter((a) => HOME_APPS.includes(a.id))].filter(
    (item, i, arr) => arr.findIndex((x) => x.id === item.id) === i,
  );

  const dock = DOCK_APPS.filter((a) => ["finder", "safari", "gallery", "contact"].includes(a.id));

  return (
    <div className="relative flex h-screen w-full flex-col overflow-hidden" style={{ backgroundImage: WALLPAPER_STYLES[wallpaper] }}>
      <header className="flex shrink-0 items-center justify-between px-5 pt-3 pb-1 text-[12px] font-semibold text-white">
        <span className="tabular-nums">{now ? now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : ""}</span>
        <span className="flex items-center gap-1.5">
          <Signal className="h-3.5 w-3.5" />
          <Wifi className="h-3.5 w-3.5" />
          <BatteryFull className="h-4 w-4" />
        </span>
      </header>

      {active ? (
        <div ref={page} className="flex min-h-0 flex-1 flex-col px-2 pb-2">
          <div className="os-panel flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl">
            <div
              className="grid shrink-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 border-b border-os-line px-3 py-2.5"
              style={{ backgroundColor: "var(--os-bar)" }}
            >
              <button
                onClick={() => {
                  useApplicationStore.getState().closeApplication(active);
                  setActive(null);
                }}
                className="flex items-center gap-1 text-sm font-medium text-sky-500"
              >
                <ChevronLeft className="h-4 w-4" /> Home
              </button>
              <p className="truncate text-center text-[13px] font-semibold text-os-fg">
                {windows[active]?.title ?? APP_TITLES[active].title}
              </p>
              <span />
            </div>
            <div className="os-scroll min-h-0 flex-1 overflow-y-auto">{renderApp(active, payload)}</div>
          </div>
        </div>
      ) : (
        <div ref={page} className="flex min-h-0 flex-1 flex-col">
          <div className="px-6 pt-8 text-center text-white">
            <p className="text-sm text-white/75">Welcome to Abinash's</p>
            <h1 className="font-display text-6xl italic">portfolio</h1>
            <p className="mt-2 text-[11px] tracking-[0.24em] text-white/65 uppercase">B.Tech AIML · {PROFILE.year}</p>
          </div>
          <div className="os-scroll mt-8 grid flex-1 grid-cols-4 content-start gap-x-3 gap-y-6 overflow-y-auto px-5 pb-4">
            {icons.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setPayload(null);
                  setActive(item.id);
                }}
                className="flex flex-col items-center gap-1.5"
              >
                <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${item.tint} text-white shadow-lg active:scale-95`}>
                  <item.icon className="h-6 w-6" strokeWidth={1.8} />
                </span>
                <span className="w-full truncate text-[11px] font-medium text-white">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <nav
        aria-label="Bottom navigation"
        className="mx-3 mb-3 flex shrink-0 items-center justify-around rounded-2xl border border-white/15 px-2 py-2 backdrop-blur-2xl"
        style={{ backgroundColor: "rgba(148,163,184,0.2)" }}
      >
        {dock.map((app) => (
          <button
            key={app.id}
            aria-label={app.label}
            onClick={() => {
              setPayload(null);
              setActive(app.id);
            }}
            className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${app.tint} text-white shadow-md active:scale-95`}
          >
            <app.icon className="h-5 w-5" strokeWidth={1.8} />
          </button>
        ))}
      </nav>
      <ImageViewer />
    </div>
  );
}

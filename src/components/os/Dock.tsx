import { useState } from "react";
import { DOCK_APPS } from "@/constants/applications";
import { useApplicationStore } from "@/store/useApplicationStore";

export function Dock() {
  const [hover, setHover] = useState<number | null>(null);
  const { windows, openApplication, focusApplication, restoreApplication } = useApplicationStore();

  function activate(id: (typeof DOCK_APPS)[number]["id"]) {
    const win = windows[id];
    if (!win) return openApplication(id);
    if (win.isMinimized) return restoreApplication(id);
    focusApplication(id);
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-2 z-[8000] flex justify-center px-3">
      <nav
        aria-label="Dock"
        onMouseLeave={() => setHover(null)}
        className="pointer-events-auto flex max-w-full items-end gap-1.5 overflow-visible rounded-2xl border border-white/15 px-2.5 py-2 backdrop-blur-2xl"
        style={{ backgroundColor: "rgba(148,163,184,0.18)", boxShadow: "0 18px 50px -18px rgba(2,6,23,0.8)" }}
      >
        {DOCK_APPS.map((app, i) => {
          const dist = hover === null ? 9 : Math.abs(hover - i);
          const scale = dist === 0 ? 1.42 : dist === 1 ? 1.18 : dist === 2 ? 1.06 : 1;
          const open = Boolean(windows[app.id]);
          return (
            <div key={app.id} className="relative flex flex-col items-center">
              {hover === i && (
                <span className="absolute -top-11 rounded-md border border-white/15 bg-slate-900/85 px-2 py-1 text-[11px] whitespace-nowrap text-white backdrop-blur">
                  {app.label}
                </span>
              )}
              <button
                aria-label={app.label}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                onClick={() => activate(app.id)}
                className={`grid h-11 w-11 place-items-center rounded-[12px] bg-gradient-to-br ${app.tint} text-white shadow-lg transition-transform duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white`}
                style={{ transform: `scale(${scale}) translateY(${dist === 0 ? -8 : dist === 1 ? -3 : 0}px)` }}
              >
                <app.icon className="h-5 w-5" strokeWidth={1.8} />
              </button>
              <span
                className={`mt-1 h-1 w-1 rounded-full bg-white/80 transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          );
        })}
      </nav>
    </div>
  );
}

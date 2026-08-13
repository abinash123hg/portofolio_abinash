import { useState } from "react";
import { ChevronLeft, ChevronRight, Lock, ExternalLink } from "lucide-react";
import { PROFILE, PROJECTS } from "@/constants/portfolio";
import { openExternal } from "@/lib/os";

const BOOKMARKS = [
  { label: "GitHub — abinash123hg", url: PROFILE.github, note: "Source code and repositories" },
  { label: "ORCID record", url: PROFILE.orcid, note: "Academic identifier" },
  ...PROJECTS.filter((p) => p.demo).map((p) => ({ label: `${p.name} — live demo`, url: p.demo!, note: p.category })),
];

export function Safari() {
  const [current, setCurrent] = useState("abinashswain.portfolio/start");

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div
        className="flex shrink-0 items-center gap-2 border-b border-os-line px-3 py-2"
        style={{ backgroundColor: "var(--os-bar)" }}
      >
        <ChevronLeft className="h-4 w-4 shrink-0 text-os-muted" />
        <ChevronRight className="h-4 w-4 shrink-0 text-os-muted" />
        <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-os-line bg-os-hover px-3 py-1.5">
          <Lock className="h-3 w-3 shrink-0 text-os-muted" />
          <span className="truncate text-[12.5px] text-os-fg">{current}</span>
        </div>
      </div>

      <div className="os-scroll min-h-0 flex-1 overflow-y-auto p-6">
        <h2 className="text-xl font-bold text-os-fg">Bookmarks</h2>
        <p className="mt-1 text-sm text-os-muted">
          External sites can't run inside this window, so each bookmark opens in a real browser tab.
        </p>
        <ul className="mt-4 space-y-2">
          {BOOKMARKS.map((b) => (
            <li key={b.url}>
              <button
                onMouseEnter={() => setCurrent(b.url.replace(/^https?:\/\//, ""))}
                onClick={() => openExternal(b.url)}
                className="flex w-full min-w-0 items-center justify-between gap-3 rounded-xl border border-os-line bg-os-hover px-4 py-3 text-left hover:opacity-85"
              >
                <span className="min-w-0">
                  <span className="block truncate text-sm font-semibold text-os-fg">{b.label}</span>
                  <span className="block truncate text-xs text-os-muted">{b.note}</span>
                </span>
                <ExternalLink className="h-4 w-4 shrink-0 text-os-muted" />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Folder, FileText, User, Mail, Github, Link2, Trash2, ExternalLink } from "lucide-react";
import { PROJECTS, PROFILE } from "@/constants/portfolio";
import { useApplicationStore } from "@/store/useApplicationStore";
import { openExternal } from "@/lib/os";

type View = { id: string; label: string };

const FAVORITES: View[] = [
  { id: "about", label: "About Me" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export function Finder() {
  const [view, setView] = useState<string>("work");
  const openApplication = useApplicationStore((s) => s.openApplication);

  const project = PROJECTS.find((p) => p.id === view);

  const item =
    "flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] text-os-fg hover:bg-os-hover";

  return (
    <div className="flex h-full min-h-0">
      <aside className="os-scroll hidden w-48 shrink-0 overflow-y-auto border-r border-os-line p-2 sm:block" style={{ backgroundColor: "var(--os-bar)" }}>
        <p className="px-2.5 pt-2 pb-1 text-[11px] font-semibold text-os-muted">Favorites</p>
        {FAVORITES.map((f) => (
          <button key={f.id} className={item} onClick={() => openApplication(f.id as "about")}>
            {f.id === "about" ? <User className="h-4 w-4" /> : f.id === "resume" ? <FileText className="h-4 w-4" /> : <Mail className="h-4 w-4" />}
            <span className="truncate">{f.label}</span>
          </button>
        ))}
        <p className="px-2.5 pt-3 pb-1 text-[11px] font-semibold text-os-muted">Work</p>
        <button className={`${item} ${view === "work" ? "bg-os-hover" : ""}`} onClick={() => setView("work")}>
          <Folder className="h-4 w-4 text-sky-500" />
          <span className="truncate">All projects</span>
        </button>
        {PROJECTS.map((p) => (
          <button
            key={p.id}
            className={`${item} ${view === p.id ? "bg-os-hover" : ""}`}
            onClick={() => setView(p.id)}
          >
            <Folder className="h-4 w-4 text-sky-500" />
            <span className="truncate">{p.name}</span>
          </button>
        ))}
        <p className="px-2.5 pt-3 pb-1 text-[11px] font-semibold text-os-muted">Other</p>
        <button className={item} onClick={() => openExternal(PROFILE.github)}>
          <Github className="h-4 w-4" /> GitHub
        </button>
        <button className={item} onClick={() => openExternal(PROFILE.orcid)}>
          <Link2 className="h-4 w-4" /> ORCID
        </button>
        <button className={item} onClick={() => openApplication("trash")}>
          <Trash2 className="h-4 w-4" /> Trash
        </button>
      </aside>

      <div className="min-w-0 flex-1 p-5">
        {view === "work" ? (
          <>
            <p className="mb-4 text-[11px] tracking-[0.18em] text-os-muted uppercase">Work — 4 folders</p>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-5">
              {PROJECTS.map((p) => (
                <button
                  key={p.id}
                  onDoubleClick={() => openApplication("project-detail", { title: p.name, payload: p.id })}
                  onClick={() => setView(p.id)}
                  className="flex flex-col items-center gap-2 rounded-lg p-2 hover:bg-os-hover"
                >
                  <Folder className="h-11 w-11 text-sky-500" strokeWidth={1.4} />
                  <span className="line-clamp-2 text-center text-[12px] text-os-fg">{p.name}</span>
                </button>
              ))}
            </div>
          </>
        ) : project ? (
          <>
            <p className="mb-4 text-[11px] tracking-[0.18em] text-os-muted uppercase">{project.name}</p>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(96px,1fr))] gap-5">
              <button
                onClick={() => openApplication("project-detail", { title: project.name, payload: project.id })}
                className="flex flex-col items-center gap-2 rounded-lg p-2 hover:bg-os-hover"
              >
                <FileText className="h-11 w-11 text-os-muted" strokeWidth={1.3} />
                <span className="text-center text-[12px] text-os-fg">Case study</span>
              </button>
              {project.demo && (
                <button
                  onClick={() => openExternal(project.demo!)}
                  className="flex flex-col items-center gap-2 rounded-lg p-2 hover:bg-os-hover"
                >
                  <ExternalLink className="h-11 w-11 text-cyan-500" strokeWidth={1.3} />
                  <span className="line-clamp-2 text-center text-[12px] text-os-fg">Live demo</span>
                </button>
              )}
              <button
                onClick={() => openApplication("gallery")}
                className="flex flex-col items-center gap-2 rounded-lg p-2 hover:bg-os-hover"
              >
                <Folder className="h-11 w-11 text-sky-500" strokeWidth={1.4} />
                <span className="text-center text-[12px] text-os-fg">Visuals</span>
              </button>
            </div>
            <p className="mt-6 max-w-lg text-sm text-os-muted">{project.tagline}</p>
          </>
        ) : null}
      </div>
    </div>
  );
}

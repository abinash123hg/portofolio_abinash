import { ArrowUpRight, FolderGit2 } from "lucide-react";
import { PROJECTS } from "@/constants/portfolio";
import { useApplicationStore } from "@/store/useApplicationStore";

export function Projects() {
  const openApplication = useApplicationStore((s) => s.openApplication);

  return (
    <div className="space-y-4 p-6">
      <div>
        <h2 className="text-xl font-bold text-os-fg">Projects</h2>
        <p className="text-sm text-os-muted">Open a project to read the full case file.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {PROJECTS.map((p) => (
          <article
            key={p.id}
            tabIndex={0}
            role="button"
            onDoubleClick={() => openApplication("project-detail", { title: p.name, payload: p.id })}
            onClick={() => openApplication("project-detail", { title: p.name, payload: p.id })}
            onKeyDown={(e) => {
              if (e.key === "Enter") openApplication("project-detail", { title: p.name, payload: p.id });
            }}
            className="group cursor-pointer overflow-hidden rounded-xl border border-os-line bg-os-hover text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            <div className={`relative h-24 bg-gradient-to-br ${p.accent}`}>
              <FolderGit2 className="absolute bottom-3 left-4 h-7 w-7 text-white/90" strokeWidth={1.6} />
            </div>
            <div className="space-y-2 p-4">
              <p className="text-[11px] tracking-[0.16em] text-os-muted uppercase">{p.category}</p>
              <h3 className="flex min-w-0 items-center gap-1 text-base font-bold text-os-fg">
                <span className="truncate">{p.name}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-0 transition-opacity group-hover:opacity-70" />
              </h3>
              <p className="text-sm text-os-muted">{p.tagline}</p>
              <div className="flex flex-wrap gap-1 pt-1">
                {p.stack.slice(0, 4).map((s) => (
                  <span key={s} className="rounded border border-os-line px-1.5 py-0.5 text-[11px] text-os-muted">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

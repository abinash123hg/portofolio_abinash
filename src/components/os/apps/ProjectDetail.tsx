import { Github, ExternalLink } from "lucide-react";
import { PROJECTS } from "@/constants/portfolio";
import { LinkButton, Section, Chip } from "./shared";

export function ProjectDetail({ id }: { id?: string | null | undefined }) {
  const project = PROJECTS.find((p) => p.id === id) ?? PROJECTS[0]!;

  return (
    <div className="pb-6">
      <div className={`bg-gradient-to-br ${project.accent} px-6 py-8 text-white`}>
        <p className="text-[11px] tracking-[0.2em] uppercase opacity-85">{project.category}</p>
        <h2 className="mt-1 text-3xl font-bold">{project.name}</h2>
        <p className="mt-2 max-w-xl text-sm opacity-90">{project.tagline}</p>
      </div>

      <div className="space-y-6 px-6 pt-6">
        <div className="flex flex-wrap gap-2">
          {project.demo ? (
            <LinkButton href={project.demo}>
              <ExternalLink className="h-4 w-4" /> Live demo
            </LinkButton>
          ) : (
            <span className="inline-flex items-center rounded-lg border border-os-line bg-os-hover px-3.5 py-2 text-sm text-os-muted">
              Live demo unavailable
            </span>
          )}
          {project.repo && (
            <LinkButton href={project.repo} variant="ghost">
              <Github className="h-4 w-4" /> GitHub
            </LinkButton>
          )}
        </div>

        <Section title="Overview">
          <p>{project.description}</p>
        </Section>

        <Section title="Problem solved">
          <p>{project.problem}</p>
        </Section>

        <Section title="Key features">
          <ul className="list-disc space-y-1 pl-5">
            {project.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </Section>

        <Section title="Technology stack">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </Section>
      </div>
    </div>
  );
}

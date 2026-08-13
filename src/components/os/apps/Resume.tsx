import { useState } from "react";
import { FileText, Download } from "lucide-react";
import { PROFILE, EDUCATION, PROJECTS, SKILLS } from "@/constants/portfolio";
import { Section, Chip } from "./shared";

export function Resume() {
  const [notice, setNotice] = useState(false);

  return (
    <div className="space-y-6 p-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-2xl font-bold text-os-fg">{PROFILE.name}</h2>
          <p className="text-sm text-os-muted">{PROFILE.degree}</p>
          <p className="text-sm text-os-muted">{PROFILE.university}</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setNotice(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-3.5 py-2 text-sm font-semibold text-white hover:opacity-85"
          >
            <FileText className="h-4 w-4" /> Open Resume
          </button>
          <button
            onClick={() => setNotice(true)}
            className="inline-flex items-center gap-2 rounded-lg border border-os-line bg-os-hover px-3.5 py-2 text-sm font-semibold text-os-fg hover:opacity-85"
          >
            <Download className="h-4 w-4" /> Download
          </button>
        </div>
      </header>

      {notice && (
        <p className="rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-2 text-sm text-os-fg">
          No PDF has been uploaded yet — the full resume is shown below. Drop a PDF in and both buttons will serve it.
        </p>
      )}

      <Section title="Profile">
        <p>{PROFILE.summary}</p>
      </Section>

      <Section title="Education">
        {EDUCATION.map((e) => (
          <div key={e.title}>
            <p className="font-semibold">{e.title}</p>
            <p className="text-sm text-os-muted">
              {e.org} · {e.period}
            </p>
          </div>
        ))}
      </Section>

      <Section title="Technical skills">
        <div className="space-y-2">
          {SKILLS.map((g) => (
            <div key={g.group} className="flex flex-wrap items-center gap-1.5">
              <span className="w-24 shrink-0 text-xs text-os-muted">{g.group}</span>
              {g.items.map((i) => (
                <Chip key={i}>{i}</Chip>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Projects">
        <ul className="space-y-3">
          {PROJECTS.map((p) => (
            <li key={p.id}>
              <p className="font-semibold">
                {p.name} <span className="text-xs font-normal text-os-muted">— {p.category}</span>
              </p>
              <p className="text-sm text-os-muted">{p.tagline}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Achievements & certifications">
        <p className="text-os-muted">
          Nothing listed yet — this section is reserved for verified certificates and awards.
        </p>
      </Section>

      <Section title="Contact">
        <ul className="space-y-1">
          <li>
            <a className="underline decoration-os-muted underline-offset-2" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email}
            </a>
          </li>
          <li>
            <a className="underline decoration-os-muted underline-offset-2" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              {PROFILE.github}
            </a>
          </li>
          <li>
            <a className="underline decoration-os-muted underline-offset-2" href={PROFILE.orcid} target="_blank" rel="noopener noreferrer">
              {PROFILE.orcid}
            </a>
          </li>
        </ul>
      </Section>
    </div>
  );
}

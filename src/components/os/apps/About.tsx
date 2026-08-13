import { PROFILE, EDUCATION, SKILLS } from "@/constants/portfolio";
import { Chip, Section } from "./shared";

export function About() {
  return (
    <div className="space-y-6 p-6">
      <header className="flex min-w-0 items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-sky-500 via-blue-600 to-violet-600 text-xl font-bold text-white">
          AS
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-2xl font-bold text-os-fg">{PROFILE.name}</h2>
          <p className="text-sm text-os-muted">{PROFILE.role} · {PROFILE.year}</p>
        </div>
      </header>

      <Section title="About">
        <p>{PROFILE.summary}</p>
        <p className="mt-2">
          I work mostly in Python — cleaning data with Pandas and NumPy, training models with Scikit-learn, and putting
          them in front of people with Streamlit. Alongside that I'm learning deep learning and artificial neural
          networks, and building small web front-ends with React.
        </p>
      </Section>

      <Section title="Education">
        {EDUCATION.map((e) => (
          <div key={e.title} className="rounded-xl border border-os-line bg-os-hover p-4">
            <p className="font-semibold">{e.title}</p>
            <p className="text-sm text-os-muted">{e.org}</p>
            <p className="mt-1 text-xs tracking-wide text-os-muted uppercase">{e.period}</p>
            <p className="mt-2 text-sm">{e.detail}</p>
          </div>
        ))}
      </Section>

      <Section title="Technical skills">
        <div className="flex flex-wrap gap-1.5">
          {SKILLS.flatMap((g) => g.items).map((s) => (
            <Chip key={s}>{s}</Chip>
          ))}
        </div>
      </Section>

      <Section title="Interests">
        <p>Applied machine learning, road-safety and public-good datasets, data visualisation, and building tools that
          make analysis faster.</p>
      </Section>

      <Section title="Current focus">
        <ul className="list-disc space-y-1 pl-5">
          <li>Going deeper into deep learning and neural network architectures</li>
          <li>Shipping ML projects as usable apps rather than notebooks</li>
          <li>Strengthening SQL and data engineering fundamentals</li>
        </ul>
      </Section>
    </div>
  );
}

import { Mail, Github, Link2, Linkedin } from "lucide-react";
import { PROFILE, SOCIALS } from "@/constants/portfolio";

const ICONS = { email: Mail, github: Github, orcid: Link2, linkedin: Linkedin } as const;

export function Contact() {
  return (
    <div className="space-y-5 p-6">
      <div className="flex min-w-0 items-center gap-4">
        <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-gradient-to-br from-sky-500 via-blue-600 to-violet-600 text-lg font-bold text-white">
          AS
        </div>
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-os-fg">Let's Connect</h2>
          <p className="text-sm text-os-muted">{PROFILE.role}</p>
        </div>
      </div>

      <p className="text-sm text-os-fg">
        Have an idea, want to collaborate, or just want to talk about AI/ML and technology? Let's connect.
      </p>

      <div className="grid gap-3 sm:grid-cols-2">
        {SOCIALS.map((s) => {
          const Icon = ICONS[s.id];
          const inner = (
            <>
              <Icon className="h-5 w-5" strokeWidth={1.8} />
              <span className="block text-sm font-semibold">{s.label}</span>
              <span className="block truncate text-xs opacity-80">{s.value}</span>
            </>
          );
          return s.href ? (
            <a
              key={s.id}
              href={s.href}
              target={s.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`flex min-w-0 flex-col gap-1 rounded-xl bg-gradient-to-br ${s.tint} p-4 text-white transition-transform hover:-translate-y-0.5`}
            >
              {inner}
            </a>
          ) : (
            <div
              key={s.id}
              className="flex min-w-0 flex-col gap-1 rounded-xl border border-os-line bg-os-hover p-4 text-os-muted"
            >
              {inner}
            </div>
          );
        })}
      </div>
    </div>
  );
}

import { SKILLS } from "@/constants/portfolio";
import { Chip } from "./shared";

export function Skills() {
  return (
    <div className="space-y-5 p-6">
      <div>
        <h2 className="text-xl font-bold text-os-fg">Technical Skills</h2>
        <p className="text-sm text-os-muted">
          Skills built through coursework and personal AI/ML projects as a student developer.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {SKILLS.map((group) => (
          <div key={group.group} className="rounded-xl border border-os-line bg-os-hover p-4">
            <h3 className="text-[11px] font-semibold tracking-[0.18em] text-os-muted uppercase">{group.group}</h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {group.items.map((i) => (
                <Chip key={i}>{i}</Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

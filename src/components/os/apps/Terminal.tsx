import { useEffect, useRef, useState } from "react";
import { PROFILE, PROJECTS, SKILLS } from "@/constants/portfolio";
import { openExternal } from "@/lib/os";

const PROMPT = "abinash@portfolio ~ %";

const HELP = [
  "Available commands:",
  "  about       who I am",
  "  projects    list my projects",
  "  skills      technical skills",
  "  education   degree and university",
  "  contact     how to reach me",
  "  github      open my GitHub profile",
  "  orcid       open my ORCID record",
  "  clear       clear the screen",
];

function run(cmd: string): string[] {
  switch (cmd) {
    case "help":
      return HELP;
    case "about":
      return [
        PROFILE.name,
        `${PROFILE.degree} · ${PROFILE.year}`,
        PROFILE.university,
        "",
        PROFILE.summary,
      ];
    case "projects":
      return PROJECTS.map((p) => `  ${p.name.padEnd(20)} ${p.demo ?? "demo unavailable"}`);
    case "skills":
      return SKILLS.map((g) => `  ${g.group}: ${g.items.join(", ")}`);
    case "education":
      return [PROFILE.degree, PROFILE.university, `${PROFILE.year} — ongoing`];
    case "contact":
      return [`email:  ${PROFILE.email}`, `github: ${PROFILE.github}`, `orcid:  ${PROFILE.orcid}`];
    case "github":
      openExternal(PROFILE.github);
      return [`opening ${PROFILE.github}`];
    case "orcid":
      openExternal(PROFILE.orcid);
      return [`opening ${PROFILE.orcid}`];
    case "":
      return [];
    default:
      return [`zsh: command not found: ${cmd} — try "help"`];
  }
}

export function Terminal() {
  const [lines, setLines] = useState<string[]>([
    "Last login: today on ttys001",
    'Type "help" to see what this terminal knows.',
    "",
  ]);
  const [value, setValue] = useState("");
  const end = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    end.current?.scrollIntoView({ block: "end" });
  }, [lines]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const cmd = value.trim().toLowerCase();
    if (cmd === "clear") {
      setLines([]);
      setValue("");
      return;
    }
    setLines((l) => [...l, `${PROMPT} ${value}`, ...run(cmd), ""]);
    setValue("");
  }

  return (
    <div
      className="min-h-full cursor-text p-4 font-mono text-[12.5px] leading-relaxed text-emerald-300"
      style={{ backgroundColor: "rgba(6,10,18,0.92)" }}
      onClick={() => input.current?.focus()}
    >
      {lines.map((l, i) => (
        <p key={i} className="whitespace-pre-wrap break-words">
          {l || "\u00A0"}
        </p>
      ))}
      <form onSubmit={submit} className="flex items-center gap-2">
        <span className="shrink-0 text-sky-300">{PROMPT}</span>
        <input
          ref={input}
          aria-label="Terminal input"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          spellCheck={false}
          className="min-w-0 flex-1 bg-transparent text-emerald-200 caret-emerald-300 outline-none"
        />
      </form>
      <div ref={end} />
    </div>
  );
}

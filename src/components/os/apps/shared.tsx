import type { ReactNode } from "react";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-2">
      <h3 className="text-[11px] font-semibold tracking-[0.18em] text-os-muted uppercase">{title}</h3>
      <div className="text-sm leading-relaxed text-os-fg">{children}</div>
    </section>
  );
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-os-line bg-os-hover px-2.5 py-1 text-xs font-medium text-os-fg">
      {children}
    </span>
  );
}

export function LinkButton({
  href,
  children,
  variant = "solid",
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-semibold transition-opacity hover:opacity-85 ${
        variant === "solid"
          ? "bg-sky-500 text-white"
          : "border border-os-line bg-os-hover text-os-fg"
      }`}
    >
      {children}
    </a>
  );
}

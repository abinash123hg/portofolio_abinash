import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { TrafficLights } from "./TrafficLights";
import { useApplicationStore, type WindowState } from "@/store/useApplicationStore";

const MENU_BAR = 28;

export function Window({ win, children, toolbar }: { win: WindowState; children: ReactNode; toolbar?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ dx: number; dy: number } | null>(null);
  const {
    closeApplication,
    minimizeApplication,
    maximizeApplication,
    focusApplication,
    updateWindowPosition,
    activeId,
  } = useApplicationStore();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const anim = gsap.fromTo(
      el,
      { opacity: 0, scale: 0.94, y: 18 },
      { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: "power3.out" },
    );
    return () => {
      anim.kill();
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    gsap.to(el, {
      opacity: win.isMinimized ? 0 : 1,
      scale: win.isMinimized ? 0.5 : 1,
      y: win.isMinimized ? window.innerHeight * 0.4 : 0,
      duration: 0.32,
      ease: win.isMinimized ? "power2.in" : "power3.out",
      pointerEvents: win.isMinimized ? "none" : "auto",
    });
  }, [win.isMinimized]);

  function close() {
    const el = ref.current;
    if (!el) return closeApplication(win.id);
    gsap.to(el, {
      opacity: 0,
      scale: 0.94,
      y: 12,
      duration: 0.22,
      ease: "power2.in",
      onComplete: () => closeApplication(win.id),
    });
  }

  function onPointerDown(e: React.PointerEvent) {
    if (win.isMaximized) return;
    if ((e.target as HTMLElement).closest("button,a,input")) return;
    drag.current = { dx: e.clientX - win.position.x, dy: e.clientY - win.position.y };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent) {
    if (!drag.current) return;
    const x = Math.min(
      Math.max(e.clientX - drag.current.dx, -win.size.width + 120),
      window.innerWidth - 120,
    );
    const y = Math.min(Math.max(e.clientY - drag.current.dy, MENU_BAR), window.innerHeight - 80);
    updateWindowPosition(win.id, { x, y });
  }

  const geometry = win.isMaximized
    ? { left: 8, top: MENU_BAR + 6, width: "calc(100vw - 16px)", height: `calc(100vh - ${MENU_BAR + 100}px)` }
    : { left: win.position.x, top: win.position.y, width: win.size.width, height: win.size.height };

  const active = activeId === win.id;

  return (
    <div
      ref={ref}
      role="dialog"
      aria-label={win.title}
      onMouseDown={() => focusApplication(win.id)}
      className="os-panel absolute flex flex-col overflow-hidden rounded-xl"
      style={{
        ...geometry,
        zIndex: win.zIndex,
        maxWidth: "calc(100vw - 16px)",
        boxShadow: active
          ? "0 30px 80px -20px rgba(2,6,23,0.75), 0 0 0 0.5px rgba(255,255,255,0.08) inset"
          : "0 18px 50px -22px rgba(2,6,23,0.6)",
      }}
    >
      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => (drag.current = null)}
        onDoubleClick={() => maximizeApplication(win.id)}
        className="grid shrink-0 cursor-default touch-none grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-b border-os-line px-3 py-2.5"
        style={{ backgroundColor: "var(--os-bar)" }}
      >
        <TrafficLights
          onClose={close}
          onMinimize={() => minimizeApplication(win.id)}
          onMaximize={() => maximizeApplication(win.id)}
        />
        <p className="truncate text-center text-[13px] font-semibold text-os-fg">{win.title}</p>
        <div className="flex shrink-0 items-center gap-2 text-os-muted">{toolbar}</div>
      </div>
      <div className="os-scroll min-h-0 flex-1 overflow-y-auto">{children}</div>
    </div>
  );
}

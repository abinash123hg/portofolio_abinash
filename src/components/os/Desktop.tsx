import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MenuBar } from "./MenuBar";
import { Dock } from "./Dock";
import { DesktopIcon } from "./DesktopIcon";
import { Window } from "./Window";
import { WelcomeText } from "./WelcomeText";
import { Spotlight } from "./Spotlight";
import { LiveWallpaper } from "./LiveWallpaper";
import { ImageViewer } from "./apps/Gallery";
import { renderApp } from "./apps";
import { DESKTOP_ITEMS } from "@/constants/applications";
import { useApplicationStore } from "@/store/useApplicationStore";

const CORNERS: Record<string, string> = {
  tl: "left-4 top-10 flex flex-col gap-2",
  tr: "right-4 top-10 flex flex-col gap-2",
  bl: "left-4 bottom-28 flex flex-col gap-2",
};

export function Desktop() {
  const [selected, setSelected] = useState<string | null>(null);
  const layer = useRef<HTMLDivElement>(null);
  const { windows, order, openApplication } = useApplicationStore();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".desktop-icon-group", {
        opacity: 0,
        y: 10,
        duration: 0.6,
        stagger: 0.08,
        delay: 0.5,
        ease: "power2.out",
      });
    }, layer);
    return () => ctx.revert();
  }, []);

  return (
    <div
      className="relative h-screen w-full overflow-hidden bg-[#020617]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) setSelected(null);
      }}
    >
      {/* Pure live wallpaper — home page only, non-interactive */}
      <LiveWallpaper />

      {/* Soft vignette so windows stay readable */}
      <div
        className="pointer-events-none absolute inset-0 z-[1]"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(2,6,23,0.35) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 h-full w-full">
        <MenuBar />
        <WelcomeText />

        <div ref={layer} className="pointer-events-none absolute inset-0 z-[5]">
          {(["tl", "tr", "bl"] as const).map((corner) => (
            <div
              key={corner}
              className={`desktop-icon-group pointer-events-auto absolute ${CORNERS[corner]}`}
            >
              {DESKTOP_ITEMS.filter((i) => i.corner === corner).map((item) => (
                <DesktopIcon
                  key={`${corner}-${item.id}`}
                  item={item}
                  selected={selected === `${corner}-${item.id}`}
                  onSelect={() => setSelected(`${corner}-${item.id}`)}
                  onOpen={() => openApplication(item.id)}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Windows stack above icons, below dock/menu */}
        {order.map((id) => {
          const win = windows[id];
          if (!win || !win.isOpen) return null;
          return (
            <Window key={id} win={win}>
              {renderApp(id, win.payload)}
            </Window>
          );
        })}

        <Dock />
        <Spotlight />
        <ImageViewer />
      </div>
    </div>
  );
}

import { WALLPAPERS } from "@/constants/portfolio";
import { WALLPAPER_STYLES } from "@/lib/os";
import { useApplicationStore, type Theme } from "@/store/useApplicationStore";

const THEMES: Theme[] = ["light", "dark", "system"];

export function Settings() {
  const { theme, setTheme, wallpaper, setWallpaper } = useApplicationStore();

  return (
    <div className="space-y-6 p-6">
      <div>
        <h2 className="text-xl font-bold text-os-fg">System Settings</h2>
        <p className="text-sm text-os-muted">Appearance and wallpaper preferences are saved in this browser.</p>
      </div>

      <section className="space-y-2">
        <h3 className="text-[11px] font-semibold tracking-[0.18em] text-os-muted uppercase">Appearance</h3>
        <div className="flex gap-2">
          {THEMES.map((t) => (
            <button
              key={t}
              onClick={() => setTheme(t)}
              className={`rounded-lg border px-3.5 py-2 text-sm font-semibold capitalize ${
                theme === t ? "border-transparent bg-sky-500 text-white" : "border-os-line bg-os-hover text-os-fg"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-2">
        <h3 className="text-[11px] font-semibold tracking-[0.18em] text-os-muted uppercase">Wallpaper</h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {WALLPAPERS.map((w) => (
            <button
              key={w.id}
              onClick={() => setWallpaper(w.id)}
              aria-pressed={wallpaper === w.id}
              className={`overflow-hidden rounded-xl border-2 text-left ${
                wallpaper === w.id ? "border-sky-500" : "border-os-line"
              }`}
            >
              <span className="block h-16 w-full" style={{ backgroundImage: WALLPAPER_STYLES[w.id] }} />
              <span className="block px-2.5 py-2 text-xs text-os-fg">{w.label}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

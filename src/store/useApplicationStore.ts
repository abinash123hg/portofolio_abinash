import { create } from "zustand";
import type { WallpaperId } from "@/constants/portfolio";

export type AppId =
  | "finder"
  | "about"
  | "projects"
  | "project-detail"
  | "resume"
  | "terminal"
  | "contact"
  | "safari"
  | "gallery"
  | "skills"
  | "settings"
  | "trash";

export type Theme = "light" | "dark" | "system";

export type WindowState = {
  id: AppId;
  title: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
  zIndex: number;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  payload?: string | null | undefined;
};

type Store = {
  windows: Record<string, WindowState>;
  order: AppId[];
  activeId: AppId | null;
  topZ: number;
  spotlightOpen: boolean;
  theme: Theme;
  wallpaper: WallpaperId;
  viewer: { open: boolean; index: number };
  openApplication: (id: AppId, opts?: { title?: string; payload?: string | null }) => void;
  closeApplication: (id: AppId) => void;
  minimizeApplication: (id: AppId) => void;
  maximizeApplication: (id: AppId) => void;
  restoreApplication: (id: AppId) => void;
  focusApplication: (id: AppId) => void;
  updateWindowPosition: (id: AppId, position: { x: number; y: number }) => void;
  updateWindowSize: (id: AppId, size: { width: number; height: number }) => void;
  setSpotlight: (open: boolean) => void;
  setTheme: (theme: Theme) => void;
  setWallpaper: (w: WallpaperId) => void;
  setViewer: (v: { open: boolean; index: number }) => void;
};

const DEFAULTS: Record<AppId, { title: string; size: { width: number; height: number } }> = {
  finder: { title: "Finder", size: { width: 880, height: 540 } },
  about: { title: "About Me", size: { width: 760, height: 560 } },
  projects: { title: "Projects", size: { width: 900, height: 580 } },
  "project-detail": { title: "Project", size: { width: 820, height: 580 } },
  resume: { title: "Resume", size: { width: 800, height: 600 } },
  terminal: { title: "abinash@portfolio — zsh", size: { width: 720, height: 440 } },
  contact: { title: "Contact Me", size: { width: 640, height: 460 } },
  safari: { title: "Safari", size: { width: 900, height: 560 } },
  gallery: { title: "Photos", size: { width: 820, height: 540 } },
  skills: { title: "Skills", size: { width: 720, height: 520 } },
  settings: { title: "System Settings", size: { width: 640, height: 460 } },
  trash: { title: "Trash", size: { width: 560, height: 360 } },
};

export const APP_TITLES = DEFAULTS;

let spawnCount = 0;

function spawnPosition(size: { width: number; height: number }) {
  const vw = typeof window === "undefined" ? 1440 : window.innerWidth;
  const vh = typeof window === "undefined" ? 900 : window.innerHeight;
  const offset = (spawnCount++ % 5) * 28;
  return {
    x: Math.max(16, Math.round((vw - size.width) / 2) + offset),
    y: Math.max(44, Math.round((vh - size.height) / 2) - 20 + offset),
  };
}

export const useApplicationStore = create<Store>((set, get) => ({
  windows: {},
  order: [],
  activeId: null,
  topZ: 10,
  spotlightOpen: false,
  theme: "dark",
  wallpaper: "cinematic",
  viewer: { open: false, index: 0 },

  openApplication: (id, opts) => {
    const state = get();
    const existing = state.windows[id];
    const z = state.topZ + 1;
    if (existing) {
      set({
        windows: {
          ...state.windows,
          [id]: {
            ...existing,
            isOpen: true,
            isMinimized: false,
            zIndex: z,
            title: opts?.title ?? existing.title,
            payload: opts?.payload ?? existing.payload,
          },
        },
        topZ: z,
        activeId: id,
        order: state.order.includes(id) ? state.order : [...state.order, id],
      });
      return;
    }
    const def = DEFAULTS[id];
    const vw = typeof window === "undefined" ? 1440 : window.innerWidth;
    const size = {
      width: Math.min(def.size.width, vw - 48),
      height: def.size.height,
    };
    set({
      windows: {
        ...state.windows,
        [id]: {
          id,
          title: opts?.title ?? def.title,
          size,
          position: spawnPosition(size),
          zIndex: z,
          isOpen: true,
          isMinimized: false,
          isMaximized: false,
          payload: opts?.payload ?? null,
        },
      },
      topZ: z,
      activeId: id,
      order: [...state.order, id],
    });
  },

  closeApplication: (id) => {
    const { windows, order, activeId } = get();
    const next = { ...windows };
    delete next[id];
    const nextOrder = order.filter((o) => o !== id);
    set({
      windows: next,
      order: nextOrder,
      activeId: activeId === id ? (nextOrder[nextOrder.length - 1] ?? null) : activeId,
    });
  },

  minimizeApplication: (id) => {
    const { windows, order, activeId } = get();
    if (!windows[id]) return;
    set({
      windows: { ...windows, [id]: { ...windows[id], isMinimized: true } },
      activeId: activeId === id ? (order.filter((o) => o !== id).pop() ?? null) : activeId,
    });
  },

  maximizeApplication: (id) => {
    const { windows } = get();
    if (!windows[id]) return;
    set({ windows: { ...windows, [id]: { ...windows[id], isMaximized: !windows[id].isMaximized } } });
  },

  restoreApplication: (id) => get().openApplication(id),

  focusApplication: (id) => {
    const { windows, topZ, activeId } = get();
    if (!windows[id] || activeId === id) return;
    const z = topZ + 1;
    set({ windows: { ...windows, [id]: { ...windows[id], zIndex: z } }, topZ: z, activeId: id });
  },

  updateWindowPosition: (id, position) => {
    const { windows } = get();
    if (!windows[id]) return;
    set({ windows: { ...windows, [id]: { ...windows[id], position } } });
  },

  updateWindowSize: (id, size) => {
    const { windows } = get();
    if (!windows[id]) return;
    set({ windows: { ...windows, [id]: { ...windows[id], size } } });
  },

  setSpotlight: (open) => set({ spotlightOpen: open }),

  setTheme: (theme) => {
    if (typeof window !== "undefined") localStorage.setItem("as-theme", theme);
    set({ theme });
  },

  setWallpaper: (wallpaper) => {
    if (typeof window !== "undefined") localStorage.setItem("as-wallpaper", wallpaper);
    set({ wallpaper });
  },

  setViewer: (viewer) => set({ viewer }),
}));

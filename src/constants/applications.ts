import {
  Folder,
  Compass,
  FolderGit2,
  Image,
  User,
  TerminalSquare,
  Mail,
  Trash2,
  FileText,
  Cpu,
  type LucideIcon,
} from "lucide-react";
import type { AppId } from "@/store/useApplicationStore";

export type AppMeta = { id: AppId; label: string; icon: LucideIcon; tint: string };

export const DOCK_APPS: AppMeta[] = [
  { id: "finder", label: "Finder", icon: Folder, tint: "from-sky-400 to-blue-600" },
  { id: "safari", label: "Safari", icon: Compass, tint: "from-cyan-400 to-blue-500" },
  { id: "projects", label: "Projects", icon: FolderGit2, tint: "from-violet-500 to-indigo-600" },
  { id: "gallery", label: "Photos", icon: Image, tint: "from-fuchsia-500 to-rose-500" },
  { id: "about", label: "About Me", icon: User, tint: "from-amber-400 to-orange-500" },
  { id: "terminal", label: "Terminal", icon: TerminalSquare, tint: "from-slate-700 to-slate-900" },
  { id: "contact", label: "Contact", icon: Mail, tint: "from-emerald-400 to-teal-600" },
  { id: "trash", label: "Trash", icon: Trash2, tint: "from-slate-400 to-slate-600" },
];

export type DesktopItem = AppMeta & { corner: "tl" | "tr" | "bl"; payload?: string };

export const DESKTOP_ITEMS: DesktopItem[] = [
  { id: "resume", label: "Resume.pdf", icon: FileText, tint: "from-slate-200 to-slate-400", corner: "tl" },
  { id: "about", label: "About Me", icon: User, tint: "from-amber-400 to-orange-500", corner: "tl" },
  { id: "contact", label: "Contact", icon: Mail, tint: "from-emerald-400 to-teal-600", corner: "bl" },
  { id: "terminal", label: "Terminal", icon: TerminalSquare, tint: "from-slate-700 to-slate-900", corner: "bl" },
  { id: "projects", label: "Projects", icon: FolderGit2, tint: "from-sky-400 to-blue-600", corner: "tr" },
  { id: "skills", label: "Skills", icon: Cpu, tint: "from-violet-500 to-indigo-600", corner: "tr" },
  { id: "gallery", label: "Gallery", icon: Image, tint: "from-fuchsia-500 to-rose-500", corner: "tr" },
];

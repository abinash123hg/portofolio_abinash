import { Trash2 } from "lucide-react";
import { About } from "./About";
import { Contact } from "./Contact";
import { Finder } from "./Finder";
import { Gallery } from "./Gallery";
import { ProjectDetail } from "./ProjectDetail";
import { Projects } from "./Projects";
import { Resume } from "./Resume";
import { Safari } from "./Safari";
import { Settings } from "./Settings";
import { Skills } from "./Skills";
import { Terminal } from "./Terminal";
import type { AppId } from "@/store/useApplicationStore";

export { About, Contact, Finder, Gallery, ProjectDetail, Projects, Resume, Safari, Settings, Skills, Terminal };

function Trash() {
  return (
    <div className="grid h-full place-items-center gap-2 p-10 text-center">
      <Trash2 className="mx-auto h-10 w-10 text-os-muted" strokeWidth={1.4} />
      <p className="text-sm text-os-muted">Trash is empty. Nothing here got thrown away.</p>
    </div>
  );
}

export function renderApp(id: AppId, payload?: string | null) {
  switch (id) {
    case "finder":
      return <Finder />;
    case "about":
      return <About />;
    case "projects":
      return <Projects />;
    case "project-detail":
      return <ProjectDetail id={payload} />;
    case "resume":
      return <Resume />;
    case "terminal":
      return <Terminal />;
    case "contact":
      return <Contact />;
    case "safari":
      return <Safari />;
    case "gallery":
      return <Gallery />;
    case "skills":
      return <Skills />;
    case "settings":
      return <Settings />;
    case "trash":
      return <Trash />;
    default:
      return null;
  }
}

import projectData from "../data/projects.json";
import type { Project } from "../types";
import StatusBadge from "./StatusBadge";

const projects = projectData as Project[];

export default function ProjectList() {
  return (
    <ul className="projects">
      {projects.map((p) => (
        <li key={p.id} className="project">
          <div className="project-head">
            <h3 className="project-name">
              {p.repo ? (
                <a href={p.repo} target="_blank" rel="noopener noreferrer">
                  {p.name}
                </a>
              ) : (
                p.name
              )}
            </h3>
            <StatusBadge status={p.status} />
          </div>
          <p className="project-meta">{p.period}</p>
          <p className="project-summary">{p.summary}</p>
          <ul className="stack" aria-label="Tech stack">
            {p.stack.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}

"use client";

import { useEffect, useState } from "react";

type Project = {
  id: string;
  name: string;
  description: string;
  language: string | null;
  repositoryUrl: string;
  demoUrl: string | null;
};

type ProjectState =
  | { status: "loading" }
  | { status: "ready"; projects: Project[] }
  | { status: "error"; message: string };

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5288";

export default function ProjectList() {
  const [state, setState] = useState<ProjectState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function loadProjects() {
      try {
        const response = await fetch(`${API_URL}/api/projects`, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          let message = `Projects request failed with status ${response.status}`;
          try {
            const problem = (await response.json()) as { title?: string };
            if (problem.title) message = problem.title;
          } catch {
            // Keep the status-based message if the API did not return JSON.
          }
          throw new Error(message);
        }

        const projects = (await response.json()) as Project[];
        if (!Array.isArray(projects)) {
          throw new Error("The projects endpoint did not return a list");
        }

        setState({ status: "ready", projects });
      } catch (error) {
        if (!controller.signal.aborted) {
          setState({ status: "error", message: error instanceof Error ? error.message : "An unexpected error occurred." });
        }
      }
    }

    void loadProjects();
    return () => controller.abort();
  }, []);

  if (state.status === "loading") {
    return <p className="projects-status" role="status">Loading projects…</p>;
  }

  if (state.status === "error") {
    return (
      <div className="projects-empty projects-error" role="alert">
        <div className="empty-icon" aria-hidden="true">!</div>
        <div><p className="empty-kicker">CONNECTION ISSUE</p><h3>Projects could not be loaded.</h3><p>{state.message}</p></div>
      </div>
    );
  }

  if (state.projects.length === 0) {
    return (
      <div className="projects-empty">
        <div className="empty-icon" aria-hidden="true">&lt;/&gt;</div>
        <div><p className="empty-kicker">CONNECTED TO THE API</p><h3>No projects have been added yet.</h3><p>Once repositories are selected, they will appear here.</p></div>
        <span className="empty-index">00 — 00</span>
      </div>
    );
  }

  return (
    <div className="project-grid">
      {state.projects.map((project) => (
        <article className="project-card" key={project.id}>
          <div className="project-card-art"><span>{project.language ?? "PROJECT"}</span><b aria-hidden="true">↗</b></div>
          <div className="project-card-copy">
            <p className="eyebrow">PROJECT</p>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="project-card-links">
              <a href={project.repositoryUrl} target="_blank" rel="noreferrer">Repository ↗</a>
              {project.demoUrl && <a href={project.demoUrl} target="_blank" rel="noreferrer">Live demo ↗</a>}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

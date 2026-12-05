import { useMemo, useRef } from "react";
import { sortedProjects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import { profile } from "../data/profile";

function Projects() {
  const railRef = useRef(null);

  const featured = useMemo(
    () => sortedProjects.filter((project) => project.featured),
    []
  );
  // Full inventory for the rail so all 6 stay clickable in one strip
  const railProjects = sortedProjects;

  const scrollRail = (direction) => {
    const node = railRef.current;
    if (!node) return;
    const amount = Math.min(360, node.clientWidth * 0.75);
    node.scrollBy({ left: direction * amount, behavior: "smooth" });
  };

  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <p className="section-subtitle mb-4">
          Featured Applied AI and SaaS work, plus earlier full-stack and frontend
          projects. All previous projects are kept here.
        </p>

        <div className="projects-featured mb-5">
          <div className="projects-featured-label">Featured showcase</div>
          <div className="row g-4">
            {featured.map((project) => (
              <div
                key={`featured-${project.id}-${project.name}`}
                className="col-lg-6"
              >
                <ProjectCard project={project} variant="featured" />
              </div>
            ))}
          </div>
        </div>

        <div className="projects-rail-header">
          <div>
            <h3 className="projects-rail-title">All projects</h3>
            <p className="projects-rail-subtitle mb-0">
              Scroll the rail — {railProjects.length} projects, snap-aligned.
            </p>
          </div>
          <div className="projects-rail-controls">
            <button
              type="button"
              className="btn btn-ghost btn-sm projects-rail-btn"
              onClick={() => scrollRail(-1)}
              aria-label="Scroll projects left"
            >
              ←
            </button>
            <button
              type="button"
              className="btn btn-ghost btn-sm projects-rail-btn"
              onClick={() => scrollRail(1)}
              aria-label="Scroll projects right"
            >
              →
            </button>
          </div>
        </div>

        <div
          className="projects-rail"
          ref={railRef}
          tabIndex={0}
          role="region"
          aria-label="Project cards"
        >
          {railProjects.map((project) => (
            <div
              key={`rail-${project.id}-${project.name}`}
              className="projects-rail-item"
            >
              <ProjectCard project={project} variant="rail" />
            </div>
          ))}
        </div>

        <div className="d-flex justify-content-center mt-5">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-accent btn-lg px-5"
          >
            View More Projects on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;

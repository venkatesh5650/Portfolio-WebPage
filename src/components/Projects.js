import { sortedProjects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import { profile } from "../data/profile";

function Projects() {
  return (
    <section className="section section-alt" id="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        <p className="section-subtitle mb-4">
          Featured Applied AI and SaaS work, plus earlier full-stack and frontend
          projects. All previous projects are kept here.
        </p>

        <div className="row g-4">
          {sortedProjects.map((project) => (
            <ProjectCard
              key={`${project.id}-${project.name}`}
              project={project}
            />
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

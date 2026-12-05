import { sortedProjects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import { profile } from "../data/profile";
import SectionHeader from "./SectionHeader";

function Projects() {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeader
          label="04 · selected work"
          title="Things I've"
          highlight="shipped"
          subtitle="Applied AI and SaaS flagships first — earlier full-stack builds stay in the grid. Hover a card; it tilts."
        />

        <div className="proj-grid">
          {sortedProjects.map((project) => (
            <ProjectCard
              key={`${project.id}-${project.name}`}
              project={project}
            />
          ))}
        </div>

        <div className="proj-footer-cta">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-solid"
          >
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;

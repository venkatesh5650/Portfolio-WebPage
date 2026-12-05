function ProjectCard({ project }) {
  const hasLive = Boolean(project.liveLink);
  const hasGithub = Boolean(project.githubLink);
  const highlights = project.highlights?.length ? project.highlights : null;

  return (
    <div className="col-md-6">
      <article className="card h-100 project-card">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2 gap-2">
            <h3 className="card-title h5 mb-0">{project.name}</h3>
            <div className="d-flex flex-column align-items-end gap-1">
              {project.featured && (
                <span className="badge project-badge-featured">Featured</span>
              )}
              <span className="badge project-badge-type">{project.type}</span>
            </div>
          </div>

          <p className="text-muted mb-2">{project.tagline}</p>

          {highlights ? (
            <ul className="card-text flex-grow-1 mb-2">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : (
            <p className="card-text flex-grow-1">{project.description}</p>
          )}

          <p className="project-tech mt-2">
            <strong>Tech Stack:</strong> {project.techStack}
          </p>

          <div className="mt-3 d-flex gap-2 flex-wrap">
            {hasLive && (
              <a
                href={project.liveLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-accent"
              >
                Live Demo
              </a>
            )}

            {hasGithub && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-ghost"
              >
                GitHub
              </a>
            )}

            {!hasLive && !hasGithub && (
              <span className="text-muted small">
                Links to be added — verify URLs in Phase review
              </span>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}

export default ProjectCard;

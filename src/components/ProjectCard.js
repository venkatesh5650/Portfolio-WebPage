function ProjectCard({ project }) {
  const hasLive = Boolean(project.liveLink);
  const hasGithub = Boolean(project.githubLink);
  const highlights = project.highlights?.length ? project.highlights : null;

  return (
    <div className="col-md-6 col-lg-6 mb-4">
      <div className="card h-100 shadow-sm project-card">
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2 gap-2">
            <h5 className="card-title mb-0">{project.name}</h5>
            <div className="d-flex flex-column align-items-end gap-1">
              {project.featured && (
                <span className="badge bg-success">Featured</span>
              )}
              <span className="badge bg-primary">{project.type}</span>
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
                className="btn btn-sm btn-primary"
              >
                Live Demo
              </a>
            )}

            {hasGithub && (
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-sm btn-outline-secondary"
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
      </div>
    </div>
  );
}

export default ProjectCard;

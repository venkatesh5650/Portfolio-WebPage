function ProjectCard({ project, variant = "grid" }) {
  const hasLive = Boolean(project.liveLink);
  const hasGithub = Boolean(project.githubLink);
  const highlights = project.highlights?.length ? project.highlights : null;
  const isFeatured = variant === "featured";
  const isRail = variant === "rail";

  const articleClass = [
    "card",
    "h-100",
    "project-card",
    isFeatured ? "project-card-featured" : "",
    isRail ? "project-card-rail" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <article className={articleClass}>
      <div className="card-body d-flex flex-column">
        <div className="d-flex justify-content-between align-items-start mb-2 gap-2">
          <h3 className={`card-title mb-0 ${isFeatured ? "h4" : "h5"}`}>
            {project.name}
          </h3>
          <div className="d-flex flex-column align-items-end gap-1">
            {project.featured && (
              <span className="badge project-badge-featured">Featured</span>
            )}
            <span className="badge project-badge-type">{project.type}</span>
          </div>
        </div>

        <p className="text-muted mb-2">{project.tagline}</p>

        {isFeatured && highlights ? (
          <ul className="card-text flex-grow-1 mb-2 project-highlights">
            {highlights.slice(0, 4).map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : isRail ? (
          <p className="card-text flex-grow-1 project-rail-desc">
            {project.tagline || project.description}
          </p>
        ) : highlights ? (
          <ul className="card-text flex-grow-1 mb-2">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ) : (
          <p className="card-text flex-grow-1">{project.description}</p>
        )}

        <p className="project-tech mt-2">
          <strong>Tech:</strong>{" "}
          {isRail
            ? project.techStack.split(",").slice(0, 4).join(",") +
              (project.techStack.split(",").length > 4 ? "…" : "")
            : project.techStack}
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
            <span className="text-muted small">Links coming soon</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;

function ProjectCard({ project }) {
  const hasLive = Boolean(project.liveLink);
  const hasGithub = Boolean(project.githubLink);
  const highlights = project.highlights?.length
    ? project.highlights.slice(0, 3)
    : null;

  return (
    <article className="proj-card">
      <div className="proj-card-top">
        <span className="proj-type">{project.type}</span>
        {project.featured && <span className="proj-featured">Featured</span>}
      </div>

      <h3 className="proj-title">{project.name}</h3>
      <p className="proj-tagline">{project.tagline}</p>

      {highlights ? (
        <ul className="proj-highlights">
          {highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : (
        <p className="proj-desc">{project.description}</p>
      )}

      <p className="proj-tech">{project.techStack}</p>

      <div className="proj-actions">
        {hasLive && (
          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-solid btn-sm"
          >
            Live
          </a>
        )}
        {hasGithub && (
          <a
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost btn-sm"
          >
            Code
          </a>
        )}
        {!hasLive && !hasGithub && (
          <span className="proj-soon">Links coming soon</span>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;

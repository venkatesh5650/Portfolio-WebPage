import { experiences } from "../data/experience";

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle mb-4">
          Applied AI / backend product work and earlier full-stack practice.
        </p>

        <div className="experience-list">
          {experiences.map((job) => (
            <article key={job.id} className="card experience-card mb-4">
              <div className="card-body">
                <h3 className="card-title h5">{job.role}</h3>

                <p className="text-muted mb-2">
                  {job.company} · {job.location} · {job.period}
                </p>

                {job.summary && <p className="body-soft">{job.summary}</p>}

                {job.projects?.map((project) => (
                  <div key={project.name} className="mt-3">
                    <h4 className="h6 experience-project-title mb-1">
                      {project.name}
                    </h4>
                    {project.techStack && (
                      <p className="project-tech mb-2">{project.techStack}</p>
                    )}
                    <ul>
                      {project.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}

                {job.bullets?.length > 0 && (
                  <ul className="mt-3">
                    {job.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Experience;

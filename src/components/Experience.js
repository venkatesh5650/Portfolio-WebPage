import { experiences } from "../data/experience";

function Experience() {
  return (
    <section className="section" id="experience">
      <div className="container">
        <h2 className="section-title mb-3">Experience</h2>
        <p className="section-subtitle mb-4">
          Applied AI / backend product work and earlier full-stack practice.
        </p>

        {experiences.map((job) => (
          <div key={job.id} className="card shadow-sm experience-card mb-4">
            <div className="card-body">
              <h5 className="card-title">{job.role}</h5>

              <p className="text-muted mb-2">
                {job.company} · {job.location} · {job.period}
              </p>

              {job.summary && <p>{job.summary}</p>}

              {job.projects?.map((project) => (
                <div key={project.name} className="mt-3">
                  <h6 className="mb-1">{project.name}</h6>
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
          </div>
        ))}
      </div>
    </section>
  );
}

export default Experience;

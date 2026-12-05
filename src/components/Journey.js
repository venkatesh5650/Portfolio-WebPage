import { experiences } from "../data/experience";
import { education } from "../data/education";
import SectionHeader from "./SectionHeader";

function Journey() {
  const items = [
    ...experiences.map((job) => ({
      id: `exp-${job.id}`,
      kind: "experience",
      period: job.period,
      title: `${job.role} @ ${job.company}`,
      meta: job.location,
      summary: job.summary,
      projects: job.projects,
      bullets: job.bullets,
    })),
    ...education.map((item) => ({
      id: `edu-${item.id}`,
      kind: "education",
      period: item.period,
      title: item.title,
      meta: `${item.institution}${item.location ? ` · ${item.location}` : ""}${
        item.gpa ? ` · GPA ${item.gpa}` : ""
      }`,
      summary: item.details?.[0],
      details: item.details?.slice(1),
    })),
  ];

  return (
    <section className="section" id="journey">
      <div className="container">
        <SectionHeader
          label="03 · journey"
          title="Where I've"
          highlight="been"
          subtitle="ComputerPort product work, NxtWave intensive learning, and the academic path behind the Applied AI focus."
        />

        <div className="timeline">
          {items.map((item) => (
            <article key={item.id} className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <p className="timeline-period">{item.period}</p>
              <h3 className="timeline-title">{item.title}</h3>
              <p className="timeline-meta">{item.meta}</p>
              {item.summary && <p className="timeline-summary">{item.summary}</p>}

              {item.projects?.map((project) => (
                <div key={project.name} className="timeline-project">
                  <h4>{project.name}</h4>
                  {project.techStack && (
                    <p className="timeline-tech">{project.techStack}</p>
                  )}
                  <ul>
                    {project.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}

              {item.bullets?.length > 0 && (
                <ul className="timeline-bullets">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              )}

              {item.details?.map((detail) => (
                <p key={detail} className="timeline-summary">
                  {detail}
                </p>
              ))}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Journey;

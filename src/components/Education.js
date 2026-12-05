import { education } from "../data/education";

function Education() {
  return (
    <section className="section section-alt" id="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle mb-4">
          Academic and intensive program foundation for software engineering.
        </p>

        {education.map((item) => (
          <article key={item.id} className="card education-card mb-4">
            <div className="card-body">
              <h3 className="card-title h5">{item.title}</h3>

              <p className="text-muted mb-2">
                {item.institution}
                {item.location ? ` — ${item.location}` : ""}
              </p>

              <p className="body-soft mb-2">
                <strong>Duration:</strong> {item.period}
              </p>

              {item.gpa && (
                <p className="body-soft mb-2">
                  <strong>GPA:</strong> {item.gpa}
                </p>
              )}

              {item.details?.map((detail) => (
                <p key={detail} className="body-muted mb-2">
                  {detail}
                </p>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Education;

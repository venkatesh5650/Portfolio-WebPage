import { education } from "../data/education";

function Education() {
  return (
    <section className="section bg-light" id="education">
      <div className="container">
        <h2 className="section-title mb-3">Education</h2>
        <p className="section-subtitle mb-4">
          Academic and intensive program foundation for software engineering.
        </p>

        {education.map((item) => (
          <div key={item.id} className="card shadow-sm education-card mb-4">
            <div className="card-body">
              <h5 className="card-title">{item.title}</h5>

              <p className="text-muted mb-2">
                {item.institution}
                {item.location ? ` — ${item.location}` : ""}
              </p>

              <p className="mb-2">
                <strong>Duration:</strong> {item.period}
              </p>

              {item.gpa && (
                <p className="mb-2">
                  <strong>GPA:</strong> {item.gpa}
                </p>
              )}

              {item.details?.map((detail) => (
                <p key={detail} className="mb-2">
                  {detail}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;

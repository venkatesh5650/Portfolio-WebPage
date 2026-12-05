import { skillCategories, projectAlsoUsed } from "../data/skills";

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title mb-3">Skills</h2>
        <p className="section-subtitle mb-4">
          Technologies I use to build Applied AI products and backend systems.
        </p>

        {skillCategories.map((category) => (
          <div key={category.id} className="mb-4">
            <h5 className="mb-2">{category.name}</h5>
            <div className="d-flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span key={skill} className="badge rounded-pill skill-badge">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}

        <div className="mt-2">
          <h5 className="mb-2">Also used in earlier projects</h5>
          <div className="d-flex flex-wrap gap-2">
            {projectAlsoUsed.map((skill) => (
              <span key={skill} className="badge rounded-pill skill-badge">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

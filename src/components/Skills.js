import { useEffect, useMemo, useState } from "react";
import { skillCategories, projectAlsoUsed, skills } from "../data/skills";

function SkillChip({ skill, muted = false }) {
  return (
    <span
      className={`badge rounded-pill skill-badge skill-chip${
        muted ? " skill-badge-muted" : ""
      }`}
    >
      {skill}
    </span>
  );
}

function SkillsStatic() {
  return (
    <div className="skills-static">
      {skillCategories.map((category) => (
        <div key={category.id} className="mb-4">
          <h3 className="skill-category-title h5">{category.name}</h3>
          <div className="d-flex flex-wrap gap-2">
            {category.skills.map((skill) => (
              <SkillChip key={skill} skill={skill} />
            ))}
          </div>
        </div>
      ))}

      <div className="mt-2">
        <h3 className="skill-category-title h5">Also used in earlier projects</h3>
        <div className="d-flex flex-wrap gap-2">
          {projectAlsoUsed.map((skill) => (
            <SkillChip key={skill} skill={skill} muted />
          ))}
        </div>
      </div>
    </div>
  );
}

function SkillsMarquee() {
  const marqueeSkills = useMemo(
    () => [...skills, ...projectAlsoUsed],
    []
  );

  // Duplicate track for seamless CSS loop
  const track = useMemo(
    () => [...marqueeSkills, ...marqueeSkills],
    [marqueeSkills]
  );

  return (
    <div className="skills-marquee" aria-label="Scrolling skill list">
      <div className="skills-marquee-viewport">
        <div
          className="skills-marquee-fade skills-marquee-fade-left"
          aria-hidden="true"
        />
        <div
          className="skills-marquee-fade skills-marquee-fade-right"
          aria-hidden="true"
        />
        <div className="skills-marquee-track">
          {track.map((skill, index) => (
            <SkillChip
              key={`${skill}-${index}`}
              skill={skill}
              muted={projectAlsoUsed.includes(skill)}
            />
          ))}
        </div>
      </div>
      <p className="skills-marquee-hint">Hover to pause</p>
      <div className="skills-category-strip" aria-hidden="true">
        {skillCategories.map((category) => (
          <span key={category.id} className="skills-category-pill">
            {category.name}
          </span>
        ))}
      </div>
    </div>
  );
}

function Skills() {
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduceMotion(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  return (
    <section className="section" id="skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle mb-4">
          Technologies I use to build Applied AI products and backend systems.
        </p>

        {reduceMotion ? (
          <SkillsStatic />
        ) : (
          <>
            <SkillsMarquee />
            {/* Screen-reader inventory while marquee is decorative motion */}
            <div className="visually-hidden">
              {skillCategories.map((category) => (
                <div key={category.id}>
                  <h3>{category.name}</h3>
                  <ul>
                    {category.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default Skills;

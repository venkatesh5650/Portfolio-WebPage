import { useState } from "react";
import { skillCategories, projectAlsoUsed } from "../data/skills";
import SectionHeader from "./SectionHeader";

function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id);
  const active =
    skillCategories.find((category) => category.id === activeId) ||
    skillCategories[0];

  return (
    <section className="section" id="skills">
      <div className="container">
        <SectionHeader
          label="02 · stack"
          title="Technologies I"
          highlight="speak"
          subtitle="From LangGraph workflows to pixel-ready UIs — pick a category to see where I spend my time."
        />

        <div className="skill-tabs" role="tablist" aria-label="Skill categories">
          {skillCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={category.id === activeId}
              className={`skill-tab${
                category.id === activeId ? " is-active" : ""
              }`}
              onClick={() => setActiveId(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="skill-panel" role="tabpanel">
          {active.skills.map((skill) => (
            <div key={skill.name} className="skill-row">
              <div className="skill-row-top">
                <span className="skill-name">{skill.name}</span>
                <span className="skill-level">{skill.level}%</span>
              </div>
              <div className="skill-track" aria-hidden="true">
                <div
                  className="skill-fill"
                  style={{ width: `${skill.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="also-used">
          <p className="also-used-label">Also used in earlier projects</p>
          <div className="also-used-chips">
            {projectAlsoUsed.map((skill) => (
              <span key={skill} className="also-chip">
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

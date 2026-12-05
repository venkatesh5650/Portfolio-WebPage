import { profile } from "../data/profile";
import { sortedProjects } from "../data/projects";
import { skillCategories } from "../data/skills";
import SectionHeader from "./SectionHeader";

function About() {
  const projectCount = sortedProjects.length;
  const featuredCount = sortedProjects.filter((p) => p.featured).length;
  const stackCount = skillCategories.length;

  return (
    <section className="section" id="about">
      <div className="container">
        <SectionHeader
          label="01 · about"
          title="Engineering"
          highlight="ideas"
          subtitle="Short version: I build Applied AI products, Python backends, and reliable systems that ship."
        />

        <div className="about-chips">
          <div className="about-chip">
            <span className="about-chip-big">{profile.shortTitle}</span>
            Python backend &amp; AI products
          </div>
          <div className="about-chip">
            <span className="about-chip-big">{profile.location}</span>
            Open to all work arrangements
          </div>
        </div>

        <div className="about-copy">
          <p>
            Hey — I&apos;m <strong>{profile.name}</strong>. {profile.summary}
          </p>
          <p>{profile.aboutBridge}</p>
          <ul className="about-list">
            {profile.aboutBullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>

        <div className="stat-strip" aria-label="Highlights">
          <div className="stat">
            <span className="stat-num">{projectCount}</span>
            <span className="stat-label">Projects shipped</span>
          </div>
          <div className="stat">
            <span className="stat-num">{featuredCount}</span>
            <span className="stat-label">Flagship builds</span>
          </div>
          <div className="stat">
            <span className="stat-num">{stackCount}</span>
            <span className="stat-label">Stack categories</span>
          </div>
          <div className="stat">
            <span className="stat-num">AI</span>
            <span className="stat-label">Primary focus</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

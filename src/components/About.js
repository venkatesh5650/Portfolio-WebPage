import { profile } from "../data/profile";

function About() {
  return (
    <section className="section section-alt" id="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <p className="section-subtitle mb-3">{profile.shortTitle}</p>

        <p className="about-availability mb-3">{profile.availability}</p>

        <p className="about-summary mb-3">{profile.summary}</p>

        <p className="about-bridge">{profile.aboutBridge}</p>

        <ul className="about-list mt-3">
          {profile.aboutBullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;

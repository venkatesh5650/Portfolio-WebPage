import { profile } from "../data/profile";

function About() {
  return (
    <section className="section bg-light" id="about-inner">
      <div className="container">
        <h2 className="section-title mb-3">About Me</h2>

        <p className="section-subtitle mb-4">{profile.shortTitle}</p>

        <p className="fw-semibold text-primary mb-3">{profile.availability}</p>

        <p>{profile.summary}</p>

        <p>{profile.aboutBridge}</p>

        <ul className="mt-3">
          {profile.aboutBullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default About;

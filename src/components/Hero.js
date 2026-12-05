import { profile } from "../data/profile";

function Hero() {
  return (
    <section className="hero-section" id="hero" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-eyebrow">// applied_ai · backend · products</p>

          <h1 id="hero-heading" className="hero-title">
            {profile.firstName}{" "}
            <span className="grad">{profile.lastName}</span>
          </h1>

          <p className="hero-role type-line">
            <span className="role-accent">▍</span> {profile.shortTitle}
          </p>

          <p className="hero-text">{profile.heroIntro}</p>

          <div className="hero-btns">
            <a href="#projects" className="btn btn-solid">
              View my work
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in touch
            </a>
            <a
              href={profile.resumeFile}
              className="btn btn-ghost"
              download
            >
              Resume
            </a>
          </div>

          <div className="hero-socials">
            <a href={profile.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>

        <div className="terminal" aria-hidden="true">
          <div className="term-box">
            <div className="term-head">
              <i />
              <i />
              <i />
              <span>venkatesh — zsh</span>
            </div>
            <div className="term-body">
              <p>
                <span className="prompt">➜</span>{" "}
                <span className="cmd">whoami</span>
              </p>
              <p className="out">
                Applied AI Engineer — {profile.location}
              </p>
              <p>
                <span className="prompt">➜</span>{" "}
                <span className="cmd">cat focus.txt</span>
              </p>
              <p className="out">
                fastapi · langgraph · rag · redis · postgres
              </p>
              <p>
                <span className="prompt">➜</span>{" "}
                <span className="cmd">./ship --reliable --ai</span>
              </p>
              <p className="out">
                building products … status:{" "}
                <span className="ok">ready</span>
              </p>
              <p>
                <span className="prompt">➜</span>{" "}
                <span className="cmd">
                  echo &quot;{profile.availability}&quot;
                </span>
              </p>
              <p className="out">
                {profile.availability}
                <span className="tcursor" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

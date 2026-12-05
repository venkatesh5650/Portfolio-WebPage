import { profile } from "../data/profile";

function Hero() {
  return (
    <section className="hero-section" id="hero">
      <div className="container py-5">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <p className="hero-intro mb-2">Hi, I&apos;m</p>

            <h1 className="hero-title mb-2">
              {profile.firstName}{" "}
              <span className="hero-highlight">{profile.lastName}</span>
            </h1>

            <h2 className="hero-subtitle mb-3">{profile.title}</h2>

            <p className="hero-text mb-4">{profile.heroIntro}</p>

            <div className="d-flex gap-3 flex-wrap">
              <a href="#projects" className="btn btn-light btn-lg hero-btn">
                View Projects
              </a>

              <a
                href={profile.resumeFile}
                className="btn btn-outline-light btn-lg hero-btn-outline"
                download
              >
                Download Resume
              </a>

              <a
                href="#contact"
                className="btn btn-outline-light btn-lg hero-btn-outline"
              >
                Contact Me
              </a>
            </div>
          </div>

          <div className="col-lg-5 mt-4 mt-lg-0">
            <div className="hero-card">
              <p className="label mb-1">Location</p>
              <h5 className="mb-3">{profile.location} (Remote)</h5>

              <p className="label mb-1">Current Focus</p>
              <p className="mb-3">
                Building{" "}
                <span className="hero-highlight">
                  Applied AI products &amp; Python backends
                </span>{" "}
                with FastAPI, LangGraph, hybrid RAG, and production reliability.
              </p>

              <p className="label mb-1">Availability</p>
              <p className="mb-0 fw-semibold">{profile.availability}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

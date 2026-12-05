import { useState } from "react";
import { profile } from "../data/profile";

function Contact() {
  const [showMessage, setShowMessage] = useState(false);

  const handleEmailClick = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(profile.email).catch(() => {});
    }

    window.location.href = `mailto:${profile.email}?subject=Applied%20AI%20%2F%20Backend%20Opportunity&body=Hi%20Venkatesh,%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.%0D%0A`;

    setShowMessage(true);

    setTimeout(() => {
      setShowMessage(false);
    }, 4000);
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle mb-4">
          Let’s discuss Applied AI, backend engineering, or collaboration
          opportunities.
        </p>

        <div className="row">
          <div className="col-md-6 mb-4">
            <h3 className="h5 contact-heading mb-3">Get in Touch</h3>

            <p className="body-soft mb-2">
              <strong>Email:</strong>{" "}
              <a href={`mailto:${profile.email}`} className="contact-link">
                {profile.email}
              </a>
            </p>

            <p className="body-soft mb-2">
              <strong>Phone:</strong>{" "}
              <a href={`tel:${profile.phoneTel}`} className="contact-link">
                {profile.phone}
              </a>
            </p>

            <p className="body-soft mb-2">
              <strong>GitHub:</strong>{" "}
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                {profile.github}
              </a>
            </p>

            <p className="body-soft mb-2">
              <strong>LinkedIn:</strong>{" "}
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-link"
              >
                {profile.linkedin}
              </a>
            </p>

            <p className="body-soft mb-0">
              <strong>Location:</strong> {profile.locationRemote}
            </p>
          </div>

          <div className="col-md-6">
            <h3 className="h5 contact-heading mb-3">Quick Contact</h3>

            <p className="text-muted">
              Prefer a quick connection? Use the options below to reach me
              instantly.
            </p>

            <button
              type="button"
              onClick={handleEmailClick}
              className="btn btn-accent me-2 mb-2"
            >
              Send Email
            </button>

            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="btn btn-success mb-2"
            >
              WhatsApp Me
            </a>

            {showMessage && (
              <div className="email-toast mt-3" role="status">
                Email copied to clipboard. You can paste it into Gmail or any
                email client if needed.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

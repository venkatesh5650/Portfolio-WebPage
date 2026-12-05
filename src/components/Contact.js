import { useState } from "react";
import { profile } from "../data/profile";
import SectionHeader from "./SectionHeader";

function Contact() {
  const [showMessage, setShowMessage] = useState(false);

  const handleEmailClick = () => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(profile.email).catch(() => {});
    }

    window.location.href = `mailto:${profile.email}?subject=Applied%20AI%20%2F%20Backend%20Opportunity&body=Hi%20Venkatesh,%0D%0A%0D%0AI%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you.%0D%0A`;

    setShowMessage(true);
    setTimeout(() => setShowMessage(false), 4000);
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="container contact-wrap">
        <SectionHeader
          label="05 · contact"
          title="Let's build something"
          highlight="useful"
          subtitle={`Based in ${profile.location} — open to Applied AI / backend roles, collaborations, or a quick intro.`}
        />

        <div className="contact-cta-row">
          <button
            type="button"
            onClick={handleEmailClick}
            className="btn btn-solid btn-lg"
          >
            Email me
          </button>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost btn-lg"
          >
            WhatsApp
          </a>
          <a
            href={profile.resumeFile}
            download
            className="btn btn-ghost btn-lg"
          >
            Download resume
          </a>
        </div>

        <div className="contact-meta">
          <a href={`mailto:${profile.email}`} className="contact-link">
            {profile.email}
          </a>
          <a href={`tel:${profile.phoneTel}`} className="contact-link">
            {profile.phone}
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            GitHub
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            LinkedIn
          </a>
        </div>

        {showMessage && (
          <p className="email-toast" role="status">
            Email copied — paste into your mail client if needed.
          </p>
        )}
      </div>
    </section>
  );
}

export default Contact;

import { profile } from "../data/profile";

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="footer-note">
          Applied AI · Python backend · product engineering
        </span>
      </div>
    </footer>
  );
}

export default Footer;

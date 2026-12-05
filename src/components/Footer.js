import { profile } from "../data/profile";

function Footer() {
  return (
    <footer className="footer py-4 mt-0">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <span className="text-muted">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </span>

        <span className="text-muted small">
          Built with React · Focused on Applied AI and backend product
          engineering.
        </span>
      </div>
    </footer>
  );
}

export default Footer;

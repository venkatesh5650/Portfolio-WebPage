function SectionHeader({ label, title, highlight, subtitle }) {
  return (
    <header className="sec-header">
      {label && <p className="sec-label">{label}</p>}
      <h2 className="sec-title">
        {title}
        {highlight ? (
          <>
            {" "}
            <span className="grad">{highlight}</span>
          </>
        ) : null}
      </h2>
      {subtitle && <p className="sec-sub">{subtitle}</p>}
    </header>
  );
}

export default SectionHeader;

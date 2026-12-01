function SectionHeading({ index, title, kicker, id }) {
  return (
    <header className="section-head">
      <div className="section-head__meta">
        <span className="section-index">{index}</span>
        <span className="section-rule" aria-hidden="true" />
        {kicker && <span className="section-kicker">{kicker}</span>}
      </div>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
    </header>
  );
}

export default SectionHeading;

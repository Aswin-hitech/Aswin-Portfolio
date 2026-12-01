import { NAV, PROFILE } from "../../data/content";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="brand__mark" aria-hidden="true">
            AN
          </span>
          <div>
            <strong>Aswin N</strong>
            <p>{PROFILE.tagline}</p>
          </div>
        </div>

        <nav className="footer__nav" aria-label="Footer">
          {NAV.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="footer__meta">
          <p>© {year} Aswin N. All rights reserved.</p>
          <p className="footer__built">Last update: December 1, 2026</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

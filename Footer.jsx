import { business, navLinks } from "../content.js";

export default function Footer() {
  const year = new Date().getFullYear(); // updates automatically

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <p className="logo">
            Growth <span>Engine</span>
          </p>
          <p className="footer__tagline">{business.tagline}</p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="footer__links">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="footer__contact">
          <li>
            <a href={business.instagramUrl} target="_blank" rel="noopener noreferrer">
              Instagram {business.instagramHandle}
            </a>
          </li>
          <li>
            <a href={`mailto:${business.email}`}>{business.email}</a>
          </li>
        </ul>
      </div>
      <div className="container footer__copy">
        &copy; {year} {business.name}. All rights reserved.
      </div>
    </footer>
  );
}

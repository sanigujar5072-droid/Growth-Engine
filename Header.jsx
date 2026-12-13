import { useEffect, useState } from "react";
import Icon from "./Icons.jsx";
import { navLinks } from "../content.js";

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className="header">
      <div className="container header__inner">
        <a href="#home" className="logo" onClick={close} aria-label="Growth Engine, home">
          Growth <span>Engine</span>
        </a>

        <nav
          id="site-nav"
          className={`nav ${open ? "nav--open" : ""}`}
          aria-label="Main navigation"
        >
          <ul className="nav__list">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={close}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="btn btn--primary nav__cta" onClick={close}>
            Let&rsquo;s Talk
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
      </div>
    </header>
  );
}

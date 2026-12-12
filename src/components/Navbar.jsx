import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const links = [
  ["/", "Home"],
  ["/programs", "Programs"],
  ["/learning", "Learning"],
  ["/careers", "Careers"],
  ["/resources", "Resources"],
];

export default function Navbar({ onContact }) {
  const [menu, setMenu] = useState(false);
  const close = () => setMenu(false);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <Link to="/" className="logo" onClick={close}>
          <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true">
            <path d="M2 10c8 0 12 4 14 10 2-6 6-10 14-10-4 8-8 10-14 14C10 20 6 18 2 10z" fill="#14B8A6" />
          </svg>
          BarnSwallo
        </Link>

        <button className="burger" aria-label="Toggle menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
          <span /><span /><span />
        </button>

        <nav className={`nav-links ${menu ? "show" : ""}`}>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === "/"} onClick={close}>
              {label}
            </NavLink>
          ))}
          {/* Contact opens the enquiry popup instead of changing page */}
          <button className="nav-contact" onClick={() => { close(); onContact(); }}>
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}
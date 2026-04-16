import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* TODO: Remplacer par votre logo / nom */}
        <Link to="/" className="navbar-logo">
          {/* <img src="/img/logo/logo.svg" alt="" /> */}
          Mon Site
        </Link>

        <button
          className="navbar-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          ☰
        </button>

        <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <li><NavLink to="/" onClick={() => setMenuOpen(false)}>Accueil</NavLink></li>
          <li><NavLink to="/a-propos" onClick={() => setMenuOpen(false)}>À propos</NavLink></li>
          <li><NavLink to="/actualites" onClick={() => setMenuOpen(false)}>Actualités</NavLink></li>
          <li><NavLink to="/partenaires" onClick={() => setMenuOpen(false)}>Partenaires</NavLink></li>
          <li><NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink></li>
        </ul>
      </div>
    </nav>
  );
}

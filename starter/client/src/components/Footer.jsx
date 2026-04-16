import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-links">
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/contact">Contact</Link>
        </div>
        {/* TODO: Remplacer par vos informations */}
        <p className="footer-copy">
          &copy; {new Date().getFullYear()} Mon Site. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}

import React from 'react';
import SEO from '../components/SEO';

export default function Legal() {
  return (
    <>
      <SEO title="Mentions légales" noindex />

      <section className="page-header">
        <h1>Mentions légales</h1>
      </section>

      <section className="section legal-content">
        {/* TODO: Remplir vos mentions légales */}
        <h2>Éditeur du site</h2>
        <p>{/* TODO */}</p>

        <h2>Hébergement</h2>
        <p>{/* TODO */}</p>

        <h2>Propriété intellectuelle</h2>
        <p>{/* TODO */}</p>

        <h2>Protection des données personnelles</h2>
        <p>{/* TODO */}</p>

        <h2>Cookies</h2>
        <p>{/* TODO */}</p>
      </section>
    </>
  );
}

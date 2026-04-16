import React from 'react';
import SEO from '../components/SEO';
import ScrollReveal from '../components/ScrollReveal';

export default function About() {
  return (
    <>
      <SEO
        title="À propos"
        description="" // TODO
        canonical=""    // TODO
      />

      <section className="page-header">
        <h1>À propos</h1>
      </section>

      {/* TODO: Section Histoire */}
      <ScrollReveal>
        <section className="section">
          <h2>{/* TODO */}</h2>
          <p>{/* TODO */}</p>
        </section>
      </ScrollReveal>

      {/* TODO: Section Équipe */}
      <ScrollReveal>
        <section className="section">
          <h2>{/* TODO */}</h2>
        </section>
      </ScrollReveal>

      {/* TODO: Section Valeurs */}
      <ScrollReveal>
        <section className="section">
          <h2>{/* TODO */}</h2>
        </section>
      </ScrollReveal>

      {/* TODO: Galerie photos avec lightbox */}
      <ScrollReveal>
        <section className="section">
          <h2>{/* TODO */}</h2>
          <div className="photo-gallery">
            {/* TODO: Ajouter vos photos */}
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import ScrollReveal from '../components/ScrollReveal';

export default function Home() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch('/api/articles?limit=3')
      .then(res => res.json())
      .then(data => setArticles(data.articles || []))
      .catch(console.error);
  }, []);

  return (
    <>
      {/* TODO: Remplir les infos SEO */}
      <SEO
        title=""
        description=""
        canonical=""
      />

      {/* TODO: Section Hero */}
      <section className="hero">
        <div className="hero-content">
          <h1>{/* TODO: Titre principal */}</h1>
          <p>{/* TODO: Sous-titre */}</p>
          <Link to="/contact" className="btn btn-primary">{/* TODO: CTA */}Nous contacter</Link>
        </div>
      </section>

      {/* TODO: Section Stats */}
      <section className="stats-bar">
        {/* TODO: Ajouter vos statistiques */}
      </section>

      {/* TODO: Section Missions / Services */}
      <ScrollReveal>
        <section className="section">
          <h2>{/* TODO: Titre section */}</h2>
          {/* TODO: Contenu missions */}
        </section>
      </ScrollReveal>

      {/* Dernières actualités */}
      <ScrollReveal>
        <section className="section">
          <h2>Actualités</h2>
          <div className="card-grid">
            {articles.map(article => (
              <Link to={`/actualites/${article.slug}`} key={article.id} className="card">
                {article.cover_image && (
                  <img src={article.cover_image} alt={article.title} className="card-image" />
                )}
                <div className="card-body">
                  <h3>{article.title}</h3>
                  <p>{article.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link to="/actualites" className="btn">Voir toutes les actualités</Link>
        </section>
      </ScrollReveal>
    </>
  );
}

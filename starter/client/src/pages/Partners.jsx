import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';

export default function Partners() {
  const [partners, setPartners] = useState([]);

  useEffect(() => {
    fetch('/api/partners')
      .then(res => res.json())
      .then(setPartners)
      .catch(console.error);
  }, []);

  return (
    <>
      <SEO
        title="Partenaires"
        description="" // TODO
        canonical=""    // TODO
      />

      <section className="page-header">
        <h1>Partenaires</h1>
      </section>

      <section className="section">
        <div className="partners-grid">
          {partners.map(partner => (
            <a
              key={partner.id}
              href={partner.website_url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="partner-item"
            >
              {partner.logo_url && (
                <img src={partner.logo_url} alt={partner.name} />
              )}
              <span>{partner.name}</span>
            </a>
          ))}
        </div>

        {partners.length === 0 && (
          <p className="empty-state">Aucun partenaire pour le moment.</p>
        )}
      </section>
    </>
  );
}

import React, { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';

export default function News() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [articles, setArticles] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, totalPages: 1 });

  const page = parseInt(searchParams.get('page')) || 1;

  useEffect(() => {
    fetch(`/api/articles?page=${page}&limit=10`)
      .then(res => res.json())
      .then(data => {
        setArticles(data.articles || []);
        setPagination(data.pagination || { page: 1, totalPages: 1 });
      })
      .catch(console.error);
  }, [page]);

  return (
    <>
      <SEO
        title="Actualités"
        description="" // TODO
        canonical=""    // TODO
      />

      <section className="page-header">
        <h1>Actualités</h1>
      </section>

      <section className="section">
        <div className="card-grid">
          {articles.map(article => (
            <Link to={`/actualites/${article.slug}`} key={article.id} className="card">
              {article.cover_image && (
                <img src={article.cover_image} alt={article.title} className="card-image" />
              )}
              <div className="card-body">
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                {article.published_at && (
                  <time className="card-date">
                    {new Date(article.published_at).toLocaleDateString('fr-FR')}
                  </time>
                )}
              </div>
            </Link>
          ))}
        </div>

        {articles.length === 0 && (
          <p className="empty-state">Aucune actualité pour le moment.</p>
        )}

        {/* Pagination */}
        {pagination.totalPages > 1 && (
          <nav className="pagination">
            {page > 1 && (
              <button onClick={() => setSearchParams({ page: page - 1 })}>
                ← Précédent
              </button>
            )}
            <span>Page {pagination.page} / {pagination.totalPages}</span>
            {page < pagination.totalPages && (
              <button onClick={() => setSearchParams({ page: page + 1 })}>
                Suivant →
              </button>
            )}
          </nav>
        )}
      </section>
    </>
  );
}

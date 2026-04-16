import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import SEO from '../components/SEO';

export default function NewsDetail() {
  const { slug } = useParams();
  const [article, setArticle] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/articles/${slug}`)
      .then(res => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setArticle)
      .catch(() => setError(true));
  }, [slug]);

  if (error) {
    return (
      <section className="section">
        <h1>Article non trouvé</h1>
        <Link to="/actualites">← Retour aux actualités</Link>
      </section>
    );
  }

  if (!article) {
    return <div className="loading">Chargement...</div>;
  }

  // TODO: Remplacer par l'URL de votre site
  const baseUrl = '';
  const articleUrl = `${baseUrl}/actualites/${article.slug}`;

  return (
    <>
      <SEO
        title={article.title}
        description={article.excerpt}
        canonical={articleUrl}
        ogType="article"
        ogImage={article.cover_image ? `${baseUrl}${article.cover_image}` : ''}
        article={{
          publishedTime: article.published_at,
          modifiedTime: article.updated_at
        }}
      />

      {/* Schema.org NewsArticle + BreadcrumbList */}
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'NewsArticle',
            headline: article.title,
            description: article.excerpt,
            image: article.cover_image || '',
            datePublished: article.published_at,
            dateModified: article.updated_at,
            url: articleUrl
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Accueil', item: baseUrl || '/' },
              { '@type': 'ListItem', position: 2, name: 'Actualités', item: `${baseUrl}/actualites` },
              { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl }
            ]
          })}
        </script>
      </Helmet>

      <article className="article-detail">
        <nav className="breadcrumb">
          <Link to="/">Accueil</Link> &gt;
          <Link to="/actualites">Actualités</Link> &gt;
          <span>{article.title}</span>
        </nav>

        {article.cover_image && (
          <img src={article.cover_image} alt={article.title} className="article-cover" />
        )}

        <h1>{article.title}</h1>

        {article.published_at && (
          <time className="article-date">
            {new Date(article.published_at).toLocaleDateString('fr-FR', {
              day: 'numeric',
              month: 'long',
              year: 'numeric'
            })}
          </time>
        )}

        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        <Link to="/actualites" className="btn">← Retour aux actualités</Link>
      </article>
    </>
  );
}

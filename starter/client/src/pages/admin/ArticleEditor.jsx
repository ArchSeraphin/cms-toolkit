import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../App';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

const QUILL_MODULES = {
  toolbar: [
    [{ header: [2, 3, 4, false] }],
    ['bold', 'italic', 'underline', 'strike'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    ['blockquote', 'link', 'image'],
    ['clean']
  ]
};

export default function ArticleEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { authFetch } = useAuth();
  const isEdit = !!id;

  const [form, setForm] = useState({
    title: '',
    excerpt: '',
    content: '',
    cover_image: '',
    published: false
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Charger l'article existant
  useEffect(() => {
    if (isEdit) {
      authFetch(`/api/admin/articles`)
        .then(res => res.json())
        .then(articles => {
          const article = articles.find(a => a.id === parseInt(id));
          if (article) {
            setForm({
              title: article.title || '',
              excerpt: article.excerpt || '',
              content: article.content || '',
              cover_image: article.cover_image || '',
              published: !!article.published
            });
          }
        })
        .catch(console.error);
    }
  }, [id]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  };

  // Upload image
  async function handleImageUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await authFetch('/api/admin/media/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.url) {
        setForm({ ...form, cover_image: data.url });
      }
    } catch (err) {
      console.error('Erreur upload:', err);
    }
  }

  // Sauvegarder
  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const url = isEdit ? `/api/admin/articles/${id}` : '/api/admin/articles';
      const method = isEdit ? 'PUT' : 'POST';

      const res = await authFetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Erreur');
      }

      navigate('/admin');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="section admin-editor">
      <h1>{isEdit ? 'Modifier l\'article' : 'Nouvel article'}</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Titre *</label>
          <input
            type="text" id="title" name="title"
            className="form-input" required
            value={form.title} onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="excerpt">Extrait</label>
          <textarea
            id="excerpt" name="excerpt" rows="3"
            className="form-input"
            value={form.excerpt} onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Contenu</label>
          <ReactQuill
            value={form.content}
            onChange={value => setForm({ ...form, content: value })}
            modules={QUILL_MODULES}
            theme="snow"
          />
        </div>

        <div className="form-group">
          <label>Image de couverture</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
          {form.cover_image && (
            <div className="image-preview">
              <img src={form.cover_image} alt="Couverture" />
              <button type="button" onClick={() => setForm({ ...form, cover_image: '' })}>
                Supprimer
              </button>
            </div>
          )}
        </div>

        <div className="form-group form-checkbox">
          <input
            type="checkbox" id="published" name="published"
            checked={form.published} onChange={handleChange}
          />
          <label htmlFor="published">Publier immédiatement</label>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Enregistrement...' : 'Enregistrer'}
          </button>
          <button type="button" className="btn" onClick={() => navigate('/admin')}>
            Annuler
          </button>
        </div>
      </form>
    </section>
  );
}

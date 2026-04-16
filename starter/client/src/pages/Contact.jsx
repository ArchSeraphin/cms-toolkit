import React, { useState } from 'react';
import SEO from '../components/SEO';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || data.errors?.[0]?.msg || 'Erreur');
      }

      setStatus({ type: 'success', message: 'Message envoyé avec succès !' });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({ type: 'error', message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <SEO
        title="Contact"
        description="" // TODO
        canonical=""    // TODO
      />

      <section className="page-header">
        <h1>Contact</h1>
      </section>

      <section className="section">
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="name">Nom *</label>
            <input
              type="text" id="name" name="name"
              className="form-input" required
              value={form.name} onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              type="email" id="email" name="email"
              className="form-input" required
              value={form.email} onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="subject">Sujet</label>
            <input
              type="text" id="subject" name="subject"
              className="form-input"
              value={form.subject} onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message *</label>
            <textarea
              id="message" name="message" rows="6"
              className="form-input" required maxLength="5000"
              value={form.message} onChange={handleChange}
            />
          </div>

          {status && (
            <div className={`alert alert-${status.type}`}>{status.message}</div>
          )}

          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Envoi...' : 'Envoyer'}
          </button>
        </form>
      </section>
    </>
  );
}

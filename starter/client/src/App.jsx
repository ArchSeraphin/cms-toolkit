import React, { createContext, useState, useEffect, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SEO from './components/SEO';

// Pages publiques
import Home from './pages/Home';
import About from './pages/About';
import News from './pages/News';
import NewsDetail from './pages/NewsDetail';
import Contact from './pages/Contact';
import Partners from './pages/Partners';
import Legal from './pages/Legal';
import NotFound from './pages/NotFound';

// Pages admin
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import ArticleEditor from './pages/admin/ArticleEditor';
import PartnersDashboard from './pages/admin/PartnersDashboard';
import PartnerEditor from './pages/admin/PartnerEditor';

// ─── Auth Context ───

export const AuthContext = createContext(null);

export function useAuth() {
  return useContext(AuthContext);
}

function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // Tenter un refresh au chargement
  useEffect(() => {
    refreshToken().finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    setAccessToken(data.accessToken);
    setAdmin(data.admin);
    return data;
  }

  async function refreshToken() {
    try {
      const res = await fetch('/api/auth/refresh', {
        method: 'POST',
        credentials: 'include'
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setAccessToken(data.accessToken);
      // On garde l'admin en mémoire si déjà connu
    } catch {
      setAccessToken(null);
      setAdmin(null);
    }
  }

  async function logout() {
    await fetch('/api/auth/logout', {
      method: 'POST',
      credentials: 'include'
    });
    setAccessToken(null);
    setAdmin(null);
  }

  // Fetch authentifié avec auto-refresh
  async function authFetch(url, options = {}) {
    let token = accessToken;
    let res = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        Authorization: `Bearer ${token}`
      }
    });

    if (res.status === 401) {
      await refreshToken();
      token = accessToken;
      res = await fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${token}`
        }
      });
    }

    return res;
  }

  return (
    <AuthContext.Provider value={{ accessToken, admin, loading, login, logout, authFetch }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── Route protégée ───

function ProtectedRoute({ children }) {
  const { accessToken, loading } = useAuth();
  if (loading) return <div className="loading">Chargement...</div>;
  if (!accessToken) return <Navigate to="/admin/login" replace />;
  return children;
}

// ─── App ───

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <BrowserRouter>
          {/* TODO: Schema.org Organization — Remplacer par vos infos */}
          <script type="application/ld+json">
            {JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: '',       // TODO
              url: '',        // TODO
              logo: '',       // TODO
              description: '' // TODO
            })}
          </script>

          <Navbar />
          <main>
            <Routes>
              {/* Routes publiques */}
              <Route path="/" element={<Home />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/actualites" element={<News />} />
              <Route path="/actualites/:slug" element={<NewsDetail />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/partenaires" element={<Partners />} />
              <Route path="/mentions-legales" element={<Legal />} />

              {/* Routes admin */}
              <Route path="/admin/login" element={<Login />} />
              <Route path="/admin" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/admin/articles/new" element={<ProtectedRoute><ArticleEditor /></ProtectedRoute>} />
              <Route path="/admin/articles/:id" element={<ProtectedRoute><ArticleEditor /></ProtectedRoute>} />
              <Route path="/admin/partenaires" element={<ProtectedRoute><PartnersDashboard /></ProtectedRoute>} />
              <Route path="/admin/partenaires/new" element={<ProtectedRoute><PartnerEditor /></ProtectedRoute>} />
              <Route path="/admin/partenaires/:id" element={<ProtectedRoute><PartnerEditor /></ProtectedRoute>} />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </BrowserRouter>
      </AuthProvider>
    </HelmetProvider>
  );
}

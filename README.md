# cms-toolkit

Boîte à outils pour créer des sites web avec un CMS léger sur mesure.
Deux fichiers, un workflow.

## Contenu

| Fichier / Dossier | Rôle |
|---|---|
| `generator.html` | Formulaire → génère un prompt Claude Code complet |
| `starter/` | Squelette CMS à copier pour chaque nouveau projet |

---

## Workflow — Nouveau projet

```bash
# 1. Copier le starter dans le dossier du projet
cp -r starter/ ~/projets/mon-client

# 2. Ouvrir generator.html dans un navigateur
#    Remplir le formulaire, copier le prompt généré

# 3. Dans le dossier du projet, lancer Claude Code
cd ~/projets/mon-client
claude

# 4. Coller le prompt
#    Claude Code personnalise le design, le contenu,
#    les entités admin et la configuration
```

---

## Workflow — Refaire un site existant

Sélectionner le mode **"Refaire un site existant"** dans `generator.html`.

L'agent va :
1. Auditer le site source via WebFetch → créer `CONTENT_AUDIT.md`
2. Télécharger les images identifiées
3. Reconstruire sous le CMS Starter avec le nouveau design

---

## Stack du starter

| Couche | Tech |
|---|---|
| Serveur | Node.js + Express 4 + Passenger (Plesk) |
| Base de données | MySQL 8+ (mysql2/promise pool) |
| Auth | JWT 15 min + Refresh Token 7j (httpOnly, SHA-256 en DB) |
| Frontend | React 18 + Vite 5 |
| Médias | Multer + Sharp → WebP auto |
| Email | Nodemailer SMTP |
| SEO | react-helmet-async, sitemap dynamique, Schema.org |
| Sécurité | Helmet CSP, bcrypt×12, rate-limit, xss sanitize, express-validator |

---

## Setup minimal du starter

```bash
cd starter/
cp .env.example .env        # remplir DB_*, JWT_SECRET, SMTP_*
npm install
cd client && npm install && cd ..
node seed/seed.js           # crée les tables + compte admin
npm run dev                 # backend :3000 + frontend :5173
```

Accès admin : `http://localhost:5173/admin`

---

## Structure du starter

```
starter/
├── app.js                    # Express + Helmet + CORS + SPA fallback
├── package.json
├── .env.example
├── .htaccess                 # Passenger / mod_rewrite
├── robots.txt
├── src/
│   ├── config/database.js    # Pool MySQL
│   ├── controllers/          # auth, articles, contact, media, partners
│   ├── middleware/           # auth.js (JWT), rateLimiter.js
│   └── routes/               # api.js, admin.js, sitemap.js
├── seed/seed.js              # Tables + admin initial
├── scripts/convert-photos.js # Batch JPG/PNG → WebP
└── client/                   # React + Vite
    ├── src/
    │   ├── components/       # Navbar, Footer, SEO, ScrollReveal
    │   ├── pages/            # Home, About, News, Contact, Partners, Legal…
    │   ├── pages/admin/      # Login, Dashboard, éditeurs
    │   └── styles/main.css   # Design system (variables CSS — à réécrire par projet)
    └── vite.config.js        # Proxy /api → :3000
```

# LE K — Agence de Communication Digitale 360°

**Version:** 2.0 (26 avril 2026) — Production Ready ✓  
**Localisation:** Abidjan, Côte d'Ivoire  
**Expertise:** Afrique de l'Ouest + International

---

## Nouvelles fonctionnalités v2.0

✓ **Audit Digital Expert** — Quiz 8 questions + scoring  
✓ **Admin Dashboard** — Gestion audits + envoi rapports  
✓ **Rapports Personnalisés** — Email/WhatsApp automatiques  
✓ **Design Harmonisé** — Polices Mulish/Geologica, sans emojis  
✓ **Effet 3D** — Section contact responsive  
✓ **Plaquette Téléchargeable** — PDF dans section à-propos  

---

## Structure du projet

```
le-k/
├── index.html                    # Accueil
├── audit.html                    # Quiz audit digital (8 questions)
├── kontact.html                  # Contact + formulaire + section 3D
├── a-propos.html                 # À propos + téléchargement plaquette
├── admin-dashboard.html          # Tableau de bord admin (NEW)
├── blog.html                     # Blog
├── services.html                 # Services
├── realisations.html             # Portfolio
└── [autres pages HTML]

├── css/
│   └── main.css                  # Design system (Mulish + Geologica)

├── js/
│   ├── components.js             # Navigation + Footer
│   └── report-generator.js       # Génération rapports (NEW)

├── assets/
│   ├── icons/                    # Logo, favicon
│   ├── images/                   # Photos, héros
│   └── PLAQUETTE DE LE K (3).pdf # Téléchargeable

├── netlify.toml                  # Config Netlify
├── GUIDE-DEPLOIEMENT.md          # Documentation
└── CHECKLIST-DEPLOIEMENT.md      # Checklist pré-go
```
│   ├── images/
│   │   ├── heroes/      ← Illustrations hero pages
│   │   ├── team/        ← Photos équipe (remplacer les placeholders)
│   │   ├── realisations/← Thumbnails portfolio
│   │   ├── clients/     ← Logos clients
│   │   └── blog/        ← Images articles
│   └── og/
│       └── og-image.svg ← Image OG pour partage social
│
├── netlify.toml         ← Config hébergement Netlify
├── robots.txt
└── sitemap.xml
```

---

## Hébergement sur Netlify

### Option 1 — Drag & Drop (le plus simple)
1. Aller sur [app.netlify.com](https://app.netlify.com)
2. Créer un compte gratuit
3. Glisser-déposer le dossier `le-k/` dans la zone de déploiement
4. Le site est en ligne en 30 secondes ✅

### Option 2 — Via Git (recommandé pour les mises à jour)
```bash
# Initialiser un repo Git
git init
git add .
git commit -m "Initial commit — Le K website"

# Connecter à GitHub puis déployer depuis Netlify
```

---

## Ajouter vos vraies images

Remplacez les placeholders SVG par vos images dans les dossiers correspondants :

| Dossier | Contenu | Format recommandé |
|---|---|---|
| `assets/images/team/` | Photos de l'équipe | JPG/WebP, 400×400px |
| `assets/images/realisations/` | Thumbnails portfolio | JPG/WebP, 800×450px |
| `assets/images/clients/` | Logos clients | SVG ou PNG transparent |
| `assets/images/blog/` | Images articles | JPG/WebP, 800×450px |
| `assets/images/heroes/` | Illustrations hero | SVG ou PNG |

---

## Design System

**Couleurs :**
- `--navy: #1c1c25` — Fond principal
- `--purple-deep: #2d001f` — Cards, sections sombres
- `--pink: #e60470` — Accent principal
- `--white: #ffffff`

**Typographies :**
- Headings : **Inter** (700/800/900)
- Body : **Geologica** (400/500/600)

**Fonctionnalités actives :**
- ✅ Nav + Footer injectés automatiquement sur toutes les pages
- ✅ Menu mobile responsive
- ✅ Scroll reveal animations
- ✅ Formulaire de contact avec validation
- ✅ Formulaires newsletter
- ✅ Accordéons FAQ
- ✅ Tabs (services)
- ✅ Filtres (portfolio, blog, jobs)
- ✅ Modals (réalisations, jobs)
- ✅ Compteurs animés
- ✅ Toast notifications
- ✅ Marquee animé
- ✅ Recherche blog

---

## Domaine personnalisé

Dans Netlify : Settings → Domain Management → Add custom domain
Pointez votre DNS vers les serveurs Netlify indiqués.

---

© 2025 Le K · Tous droits réservés

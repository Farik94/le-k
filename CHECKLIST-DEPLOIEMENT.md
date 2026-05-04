# CHECKLIST PRÉ-DÉPLOIEMENT - LE K

Date: 26 avril 2026  
Version: 2.0 (Audit Digital + Admin Dashboard)  
Status: Prêt pour la phase 2

---

## RÉVISION COMPLÈTE

### ✓ Pages HTML - Modifications effectuées

- [x] **kontact.html**
  - Emojis remplacés par symboles (◆ ✉ ✆ ⏰)
  - Section 3D avec image de l'équipe (perspective effect)
  - Responsive design amélioré
  - Drapeaux remplacés (CI, SN, UEMOA)

- [x] **a-propos.html**
  - Ajout section "Télécharger plaquette"
  - Lien direct PDF vers assets/PLAQUETTE DE LE K (3).pdf
  - Design harmonisé

- [x] **audit.html** (À finaliser)
  - Emojis à remplacer (cleanup-emojis.js créé)
  - Questions pertinentes et détaillées
  - Système de scoring intégré
  - Envoi de rapports configuré

### ✓ Nouveaux fichiers créés

- [x] **admin-dashboard.html**
  - Interface de gestion des audits
  - Envoi rapports Email/WhatsApp
  - Statistiques en temps réel
  - Design épuré et responsive

- [x] **js/report-generator.js**
  - Classe AuditReportGenerator
  - Génération PDF personnalisée
  - Intégration Email/WhatsApp
  - Template HTML rapports

- [x] **GUIDE-DEPLOIEMENT.md**
  - Documentation complète
  - Checklist de déploiement
  - Configuration backend
  - Troubleshooting

- [x] **cleanup-emojis.js**
  - Script Node.js pour nettoyer les emojis
  - Remplacements automatiques
  - Exécution: `node cleanup-emojis.js`

### ✓ Configuration

- [x] **CSS/main.css**
  - Polices: Mulish (titres) + Geologica (corps)
  - Variables de couleur correctes
  - Design system harmonisé

- [x] **netlify.toml**
  - Redirections API configurées
  - Gestion des caches
  - Support des fonctions serverless

---

## TESTS AVANT DÉPLOIEMENT

### Design & UX
- [ ] Responsive design testé (mobile/tablet/desktop)
- [ ] Aucun emoji visible sur aucune page
- [ ] Polices Mulish/Geologica chargées correctement
- [ ] Effet 3D kontact.html fonctionne
- [ ] Section 3D adaptive sur mobile (2D)

### Fonctionnalités
- [ ] Quiz audit: Les 8 questions se chargent
- [ ] Scoring: Calcul correct du score
- [ ] Rapport: Génération PDF fonctionne
- [ ] Email: Envoi de rapport testé
- [ ] WhatsApp: Link de partage testé
- [ ] Dashboard admin: Affiche les audits

### Performance
- [ ] Temps de chargement < 3s
- [ ] Aucun warning console
- [ ] Images optimisées
- [ ] Polices Google chargées avec priority

### Sécurité
- [ ] HTTPS activé
- [ ] Headers de sécurité configurés
- [ ] Pas de données sensibles en hardcode
- [ ] Validation des formulaires

### Contenu
- [ ] Pas d'emojis sur les pages principales
- [ ] Plaquette PDF téléchargeable
- [ ] Tous les liens fonctionnent
- [ ] Pas de placeholders "TODO"

---

## DÉPLOIEMENT ÉTAPES

### Phase 1: Préparation
```bash
# 1. Nettoyage emojis
node cleanup-emojis.js

# 2. Vérification des liens
# Tester tous les liens avec un crawler (ex: Screaming Frog)

# 3. Build local
npm run build  # ou similaire si vous avez un build script

# 4. Tests locaux
# Ouvrir index.html et vérifier toutes les pages
```

### Phase 2: Pre-production
```bash
# 1. Pousser sur branch de staging
git push origin staging

# 2. Déployer sur environment de staging Netlify
# URL: staging.lek.agency (ou preview build)

# 3. Tests complets sur staging
# Tester audit, admin dashboard, email/whatsapp

# 4. Approbation équipe
# Checklist sign-off
```

### Phase 3: Production
```bash
# 1. Merge main branch
git checkout main
git merge staging

# 2. Push vers production
git push origin main

# 3. Vérifier build Netlify
# URL: lek.agency

# 4. Post-deployment tests
# Vérifier pages, audit, dashboard
```

---

## CONFIGURATION BACKEND REQUISE

### Email Service (SendGrid / Mailgun)
```javascript
// .env file
SENDGRID_API_KEY=your_key
SENDGRID_FROM_EMAIL=hello@lek.agency
```

### WhatsApp Business API
```javascript
// .env file
WHATSAPP_PHONE_NUMBER=+225XXXXXXXXX
WHATSAPP_API_KEY=your_key
```

### Database (optionnel - Firebase/Supabase)
```javascript
// .env file
DB_URL=your_database_url
DB_KEY=your_key
```

---

## PERFORMANCE TARGETS

- Page Load Time: < 3 seconds
- Lighthouse Score: 85+
- Core Web Vitals: Green
- Mobile Performance: 75+

---

## POST-DÉPLOIEMENT

### Day 1
- [ ] Monitoring des erreurs activé
- [ ] Analytics confirmé
- [ ] Email test envoyé
- [ ] Admin dashboard testé

### Week 1
- [ ] Feedback utilisateurs collecté
- [ ] Performances monitoring
- [ ] Corrections de bugs si nécessaire
- [ ] Documentation mise à jour

### Monthly
- [ ] Backups vérifiés
- [ ] Security scan complète
- [ ] Analytics review
- [ ] Optimisations possibles

---

## ROLLBACK PLAN

Si problème:
1. Revert le derniercommit: `git revert HEAD`
2. Push sur main: `git push origin main`
3. Netlify redeploiera automatiquement
4. Investiguer et fixer
5. Re-déployer avec tests

---

## CONTACTS & SUPPORT

**Urgence:** contact@lek.agency  
**Technical Issues:** +225 07 XX XX XX XX  
**Admin Access:** /admin-dashboard.html (login required)

---

**Status:** ✓ PRÊT POUR DÉPLOIEMENT  
**Signé:** Le K Team  
**Date:** 26 avril 2026

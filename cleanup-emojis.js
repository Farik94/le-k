/**
 * Script pour nettoyer les emojis des fichiers HTML
 * À exécuter côté serveur ou dans Node.js
 */

const fs = require('fs');
const path = require('path');

// Dictionnaire de replacements d'emojis
const emojiReplacements = {
  '🛒': 'Commerce & Retail',
  '🍽️': 'Restauration',
  '👗': 'Mode & Beauté',
  '🏥': 'Santé',
  '🏦': 'Finance',
  '🏠': 'Immobilier',
  '🎓': 'Éducation',
  '💻': 'Tech',
  '💼': 'Autre',
  '📘': 'Facebook',
  '📸': 'Instagram',
  '🎵': 'TikTok',
  '💼': 'LinkedIn',
  '🐦': 'X / Twitter',
  '▶️': 'YouTube',
  '🌐': 'Site web',
  '💬': 'WhatsApp',
  '❌': 'Aucune',
  '😴': 'Jamais',
  '📅': 'Rarement',
  '📆': 'Chaque semaine',
  '🔥': 'Quotidien',
  '📣': 'Notoriété',
  '🤝': 'Clients',
  '❤️': 'Fidélisation',
  '💰': 'Ventes',
  '🌱': 'Démarrage',
  '📈': 'Modéré',
  '🚀': 'Intermédiaire',
  '💎': 'Solide',
  '✍️': 'Contenu',
  '👥': 'Audience',
  '🗺️': 'Stratégie',
  '📊': 'Publicité',
  '🎨': 'Identité',
  '⏰': 'Temps',
  '⚔️': 'Concurrence',
  '🙋': 'Solopreneur',
  '🌱': 'Micro',
  '🏢': 'PME',
  '✓': '',
  '✅': '',
  '❌': '',
  '🔒': '',
  '💬': 'Message',
  '📧': 'Email',
  '📞': 'Téléphone',
  '📍': 'Localisation',
  '⚡': 'Analyse',
  '🎡': 'Tourner',
  '🎉': 'Bonus',
  '🎯': 'Résultats',
  '⏰': 'Disponibilité',
  '🕐': 'Horaires'
};

// Chemins des fichiers HTML
const htmlFiles = [
  'audit.html',
  'kontact.html',
  'index.html',
  'a-propos.html',
  'blog.html',
  'services.html',
  'realisations.html',
  'ressources.html',
  'admin.html',
  'karrieres.html'
];

console.log('🧹 Nettoyage des emojis en cours...\n');

htmlFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  
  if (!fs.existsSync(filePath)) {
    console.log(`⊘ ${file} non trouvé`);
    return;
  }

  let content = fs.readFileSync(filePath, 'utf8');
  let modified = false;

  // Remplacer tous les emojis
  Object.entries(emojiReplacements).forEach(([emoji, replacement]) => {
    if (content.includes(emoji)) {
      content = content.split(emoji).join(replacement);
      modified = true;
    }
  });

  if (modified) {
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✓ ${file} nettoyé`);
  } else {
    console.log(`− ${file} aucun emoji trouvé`);
  }
});

console.log('\n✓ Nettoyage terminé !');

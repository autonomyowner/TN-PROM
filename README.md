# Promotion Immobilière TN PROM - Site Web

Un site web moderne et professionnel pour l'agence immobilière Promotion Immobilière TN PROM, basé à Oran, Algérie.

## 🏗️ Technologies Utilisées

- **React 18** - Framework JavaScript pour l'interface utilisateur
- **Vite** - Outil de build rapide et moderne
- **Tailwind CSS** - Framework CSS utilitaire pour le styling
- **JavaScript (ES6+)** - Langage de programmation

## 🎨 Design & Thème

Le site utilise un thème de couleurs personnalisé avec :
- **Gradient principal** : `bg-gradient-to-br from-slate-900 via-yellow-400 to-slate-900`
- **Couleurs d'accent** : Jaune/Orange pour les éléments interactifs
- **Design responsive** : Optimisé pour tous les appareils

## 📁 Structure du Projet

```
promotion-immobiliere-tn/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Navigation et en-tête
│   │   ├── Hero.jsx            # Section d'accueil avec recherche
│   │   ├── FeaturedProperties.jsx # Propriétés en vedette
│   │   ├── Services.jsx        # Services de l'agence
│   │   ├── About.jsx           # À propos de l'entreprise
│   │   ├── Contact.jsx         # Formulaire de contact
│   │   └── Footer.jsx          # Pied de page
│   ├── App.jsx                 # Composant principal
│   ├── index.css               # Styles Tailwind et personnalisés
│   └── main.jsx                # Point d'entrée
├── public/                     # Assets statiques
├── index.html                  # Template HTML
├── tailwind.config.js          # Configuration Tailwind
├── postcss.config.js           # Configuration PostCSS
└── package.json                # Dépendances et scripts
```

## 🚀 Installation et Démarrage

1. **Cloner le projet** (si applicable)
2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Démarrer le serveur de développement** :
   ```bash
   npm run dev
   ```

4. **Ouvrir dans le navigateur** :
   ```
   http://localhost:5173
   ```

## 📋 Fonctionnalités

### ✅ Implémentées
- **Design responsive** - Compatible mobile, tablette, desktop
- **Navigation fluide** - Menu hamburger pour mobile
- **Sections complètes** :
  - Hero avec recherche de propriétés
  - Propriétés en vedette (cartes vides prêtes pour images)
  - Services de l'agence
  - À propos de l'entreprise
  - Formulaire de contact
  - Footer avec informations complètes

### 🔄 À Personnaliser
- **Images des propriétés** - Remplacer les placeholders
- **Photos de l'équipe** - Ajouter les vraies photos
- **Contenu textuel** - Adapter selon vos besoins
- **Liens sociaux** - Ajouter vos vrais liens
- **Formulaire de contact** - Connecter à votre backend

## 🎯 Informations de Contact

**Promotion Immobilière TN PROM**
- **Adresse** : Bir El Djir, en face du stade Miloud Hedfi, Oran, Algeria, 31000
- **Téléphone** : 0561 60 06 69
- **Email** : tn.epi@outlook.fr

## 🛠️ Scripts Disponibles

```bash
npm run dev          # Démarrer le serveur de développement
npm run build        # Construire pour la production
npm run preview      # Prévisualiser la build de production
```

## 📱 Responsive Design

Le site est entièrement responsive avec :
- **Mobile First** - Optimisé pour les petits écrans
- **Tablette** - Adaptation pour les écrans moyens
- **Desktop** - Expérience complète sur grands écrans

## 🎨 Personnalisation

### Couleurs
Les couleurs principales sont définies dans `tailwind.config.js` :
- `primary-500` : Jaune/Orange principal
- `slate-900` : Noir pour les textes
- `slate-600` : Gris pour les textes secondaires

### Images
Pour ajouter vos images :
1. Placez-les dans le dossier `public/`
2. Remplacez les placeholders dans les composants
3. Optimisez les images pour le web (format WebP recommandé)

## 📞 Support

Pour toute question ou modification, contactez l'équipe de développement.

---

**Promotion Immobilière TN PROM** - Votre partenaire immobilier de confiance à Oran

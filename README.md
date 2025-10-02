# Installation 

cd React-ProductMarket
npm install

Dépendances principales qui seront installées automatiquement :
React 18.2.0
React DOM 18.2.0
React Router DOM 6.14.0
Tailwind CSS 4.1.8 (version spécifique importante)
DaisyUI 5.0.43 (version spécifique importante)
Dépendances de développement :
Vite 6.3.5
Plugin React pour Vite 4.2.0
PostCSS 8.4.31
Autoprefixer 10.4.16

Points importants : 
Configuration spécifique : Le projet utilise une configuration particulière avec Tailwind CSS v4.1.8, @tailwindcss/postcss v4.1.8 et DaisyUI v5.0.43 qui diffère des configurations standards de Tailwind CSS v3.x. Le fichier tailwind.config.js est adapté pour ces versions.
Si vous rencontrez des problèmes avec Tailwind CSS ou DaisyUI, assurez-vous que les versions correspondent exactement à celles spécifiées dans le package.json.
et installer les dépendances manquantes :
npm install -g tailwindcss@4.1.8
npm install -g daisyui@5.0.43

// tailwind.config.js
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}', './public/index.html'],
  plugins: [require('daisyui')],
  daisyui: {
    themes: ["light", "dark", "cupcake"],
  }
}

Et d'ajouter dans le fichier style.css :
@tailwind base;
@tailwind components;
@tailwind utilities;

# Lancement du serveur de développement

npm run dev

L'application sera alors accessible à l'adresse http://localhost:3000 (ou autre port indiqué dans la console).

# Lancement du serveur de production

npm run build

Les fichiers construits se trouveront dans le dossier dist et pourront être déployés sur un serveur web.

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

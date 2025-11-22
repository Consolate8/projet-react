# Math Assistant - AI Math Problem Solver

Une application React qui utilise Mathpix pour convertir des images de problèmes mathématiques en texte LaTeX.

## 🚀 Configuration Mathpix

Pour utiliser l'API Mathpix, vous devez :

1. **Créer un compte sur [Mathpix](https://mathpix.com/)** (compte gratuit disponible)

2. **Obtenir vos clés API** :
   - Connectez-vous à votre compte Mathpix
   - Allez dans la section "API Keys" ou "Credentials"
   - Copiez votre `app_id` et `app_key`

3. **Créer un fichier `.env`** à la racine du projet :
   ```env
   VITE_MATHPIX_APP_ID=votre_app_id_ici
   VITE_MATHPIX_APP_KEY=votre_app_key_ici
   ```

4. **Redémarrer le serveur de développement** après avoir créé le fichier `.env`

## 📖 Comment ça fonctionne

- **Scan** : Prendre une photo avec la caméra de votre appareil
- **Upload** : Télécharger une image depuis vos fichiers
- L'image est envoyée à l'API Mathpix qui extrait le texte mathématique
- Le texte extrait apparaît dans le champ de saisie pour traitement ultérieur

## 🛠️ Technologies

- React + TypeScript + Vite
- Mathpix API pour la reconnaissance de formules mathématiques
- Tailwind CSS pour le style

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

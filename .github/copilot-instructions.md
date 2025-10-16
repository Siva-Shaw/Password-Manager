# Copilot Instructions for pass-manager

This project is a minimal React + Vite setup with Tailwind CSS for styling and ESLint for linting. Use these guidelines to maximize productivity as an AI coding agent in this codebase.

## Architecture Overview
- **Frontend only**: All code is client-side React, no backend or API integration present.
- **Entrypoint**: `src/main.jsx` mounts the root React component (`App`) to the DOM.
- **Component Structure**: Components are located in `src/components/`. Example: `Navbar.jsx` is a stateless functional component.
- **Assets**: SVGs and other static assets are in `src/assets/` and `public/`.
- **Styling**: Tailwind CSS is used via `@import "tailwindcss";` in CSS files (`src/App.css`, `src/index.css`).

## Developer Workflows
- **Development server**: Run `npm run dev` to start Vite with hot module reload.
- **Build**: Run `npm run build` to create a production build in `dist/`.
- **Preview**: Run `npm run preview` to serve the production build locally.
- **Linting**: Run `npm run lint` to check code style and errors using ESLint. ESLint config is in `eslint.config.js` and uses recommended React, React Hooks, and Vite rules.

## Project Conventions & Patterns
- **React 19**: Uses React 19+ features. Prefer functional components and hooks.
- **JSX**: All components use JSX syntax. Use `className` for styling, not `class`.
- **Tailwind**: Use Tailwind utility classes for all styling. Avoid custom CSS unless necessary.
- **File Naming**: Components use PascalCase (`Navbar.jsx`).
- **Imports**: Use relative imports for local files. SVGs can be imported as React components or referenced in `public/`.
- **No TypeScript**: This template is JavaScript-only. Do not introduce TypeScript unless requested.

## Integration Points
- **Vite Plugins**: Configured in `vite.config.js` for React and Tailwind.
- **ESLint Plugins**: Configured in `eslint.config.js` for React Hooks and Vite refresh.

## Example Patterns
- **Component Example**:
  ```jsx
  // src/components/Navbar.jsx
  import React from 'react'
  const Navbar = () => (
    <div className="bg-gray-800 text-white p-4">Navbar</div>
  )
  export default Navbar
  ```
- **App Entrypoint**:
  ```jsx
  // src/main.jsx
  import App from './App.jsx'
  createRoot(document.getElementById('root')).render(<App />)
  ```

## Key Files & Directories
- `src/` - Main source code
- `src/components/` - React components
- `src/assets/` - Local assets
- `public/` - Static files
- `vite.config.js` - Vite configuration
- `eslint.config.js` - ESLint configuration
- `package.json` - Scripts and dependencies

## Additional Notes
- No backend, database, or authentication logic is present.
- No custom test setup; add tests only if requested.
- Follow the minimal, utility-first approach for UI and code structure.

---

If any conventions or workflows are unclear, ask the user for clarification or examples before proceeding with major changes.
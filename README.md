# README – Project by Liuvys Perez

## Overview

Women's Resource Center is a React and Vite application for a domestic violence
resource platform. The project preserves the original public-facing experience
while migrating the site to a modern, component-based frontend architecture.

The current implementation emphasizes accessibility, safety-conscious
interactions, reusable UI composition, and maintainable shared content. It is
structured as a multi-page React app with preserved entry paths for
`index.html` and `pages/*.html`.

## Features

- Multi-page React application with preserved page entry routes
- Shared layout with reusable header, footer, emergency support, and content sections
- Desktop and mobile navigation patterns, including an accessible hamburger menu
- Quick Exit control that redirects to a neutral site for immediate safety
- Emergency support UI with dismiss, reopen, and mobile trigger behavior
- Centralized content model for routes, navigation, support copy, and footer data
- Controlled contact form UI built with React state
- Responsive layout across desktop, tablet, and mobile breakpoints
- Accessibility-focused structure including skip navigation, semantic landmarks,
  keyboard support, focus management, and screen-reader labels

## Architecture

- React 18 with functional components only
- React Router for route handling and preserved page mapping
- Context API for shared site content and route metadata
- Custom hooks for emergency banner state, mobile navigation, scroll restoration,
  page metadata, and contact form state
- CSS Modules plus global CSS for scoped styling while preserving the original design
- Vite multi-entry build configuration for `index.html` and `pages/*.html`
- Legacy static source retained in `legacy/` for reference during the migration

## Project Structure

- `src/App.jsx`: top-level routing and preserved page path handling
- `src/layouts/SiteLayout.jsx`: shared shell for header, emergency support, footer, and routed content
- `src/components/`: reusable UI components and page sections
- `src/hooks/`: custom hooks for view state and shared behaviors
- `src/context/SiteContext.jsx`: centralized site data provider
- `src/data/siteContent.js`: shared navigation, route, emergency, and footer content
- `src/styles/`: CSS Modules and global styles
- `legacy/`: preserved static HTML/CSS reference files

## Interaction Notes

- The mobile navigation includes keyboard support, Escape-to-close behavior,
  focus containment, and body scroll locking while the menu is open.
- The emergency support experience uses a persistent dismiss state stored in
  `localStorage`, with a desktop reopen control and a mobile fixed trigger.
- The contact form is currently a controlled frontend form and does not submit
  to a backend service.

## Development

```bash
npm install
npm run dev
```

Development server: `http://localhost:5173`

```bash
npm run build
npm run preview
```

## Notes

- This repository currently provides development, build, and preview scripts only.
- There is no automated test script configured in `package.json` at this time.

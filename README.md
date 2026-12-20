# Portfolio

A single-page developer portfolio built with React. It has a home page with about, experience, skills, projects and contact sections, plus a case study page for each project.

**Live demo:** https://this-my-portfolio.netlify.app/

## Features

- **Single-page layout** with smooth scroll, reveal-on-scroll animations and a spotlight hover effect.
- **Case study pages** at `/projects/<slug>`, each with a downloadable PDF from `public/case-studies/`.
- **Interactive request flow** that shows a request travelling through each project's real architecture.
- **Command palette** (`Ctrl/Cmd + K`) for jumping to sections and case studies.
- **Terminal** for exploring the portfolio from a command line.
- **Themes:** light and dark mode, accent colours and editor-style colour schemes such as Dracula, One Dark, Tokyo Night, Monokai and Nord.
- **Page transitions** using the View Transitions API, with a fade fallback in other browsers.
- **Calendly booking** and a downloadable resume.

## Projects featured

MindRep, Bloomin' Blinds, Greeta.ai, FranFinance, DonutNV and ScanShield.

## Tech stack

- React 18, bootstrapped with Create React App (`react-scripts` 5)
- `react-icons`
- A small custom path router (no router library), in `src/router.js`
- Plain CSS in `src/styles.css` and `src/index.css`

## Getting started

Requires a current version of Node.js.

```bash
npm install
npm start
```

The app runs at [http://localhost:3000](http://localhost:3000) and reloads when you edit files.

### Scripts

| Command | What it does |
| --- | --- |
| `npm start` | Runs the app in development mode. |
| `npm run build` | Builds the production bundle into `build/`. |
| `npm test` | Runs the tests in watch mode. |

## Project structure

```
public/
  case-studies/   PDF case studies, one per project
src/
  App.js          Home page (all sections)
  CaseStudy.js    Case study page
  Root.js         Picks the home page or a case study from the URL
  router.js       Tiny path router with page transitions
  data.js         Profile, skills, experience and project content
  caseStudies.js  Case study content
  flows.js        Request flow scenarios for each project
  RequestFlow.js  Request flow visualisation
  CommandPalette.js, Terminal.js, Modal.js
  theme.js        Theme, accent and colour scheme logic
  effects.js      Scroll, reveal and spotlight effects
  calendly.js     Calendly booking helper
```

## Adding or editing a project

1. Add the project to the `projects` array in `src/data.js`, with its image in `src/assets/images/`.
2. Optionally add a request flow to `src/flows.js`. Its `project` field must match the project's `title`.
3. Optionally add a case study in `src/caseStudies.js` and its PDF in `public/case-studies/`.

## Deployment

The site is deployed on Netlify. `vercel.json` also rewrites all routes to `index.html`, so deep links such as `/projects/<slug>` work on Vercel.

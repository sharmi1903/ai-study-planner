# AI Study Planner — Week 2 Frontend

A responsive React + TypeScript + Tailwind CSS frontend skeleton for the TBI-GEU AI-Assisted Full Stack Web Development internship.

## Pages
- `/` — Home (Navbar, Hero, reusable feature Cards, Footer)
- `/about` — Project overview, problem, objectives and technology direction
- `/dashboard` — Sample study dashboard with interactive task completion
- `/login` — Login form UI (demo only)

## Reusable components
`src/components/Navbar.tsx`, `Hero.tsx`, `Card.tsx`, `Footer.tsx`

## Run locally
1. Install Node.js LTS.
2. Open this folder in VS Code.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build check
Run `npm run build`.

## Important scope note
This Week 2 deliverable is a frontend skeleton. Login is not connected to authentication, dashboard values are sample data, and Firebase/Gemini integrations are not active. Do not describe these as working backend/AI features in the internship report.

## Suggested Git commits
- `feat: add responsive shared navigation and footer`
- `feat: build home page with hero and reusable feature cards`
- `feat: add about dashboard and login page routes`
- `chore: add project documentation and responsive styling`

## Image note
The dashboard preview and decorative elements are created with CSS and UI components, so the project does not depend on external image downloads. Google Fonts require an internet connection; the site has system font fallbacks.

# Gowsalya Ganesan — AI & Data Science Portfolio

Personal portfolio for **Gowsalya Ganesan** ("The Intelligence Lab"), built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Features

- **Single-page portfolio** with sticky section navigation, active section tracking, and accessible mobile menu (`Escape` to close).
- **Featured Projects (6)** with project-specific conceptual SVG diagrams, verified GitHub repository links, and an accessible detail modal (`Escape` and backdrop click to close).
- **Project Archive (`/projects`)** with search by title or technology, category filters, and detail modals for all additional verified GitHub repositories.
- **Honest Skills Matrix** displaying `BEGINNER` and `INTERMEDIATE` labels without fabricated numerical scores.
- **Resume Section** with an embedded desktop preview and working **View Resume** / **Download Resume** actions pointing to `public/resume/Gowsalya-Ganesan-Resume.pdf`.
- **Validated Contact Form** with a transparent `mailto:` fallback.

## Local Development

### Prerequisites

- Node.js 20+ (tested on Node v24.8.0)
- npm 10+

### Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Updating Your Resume PDF

The current resume PDF is stored at:

```
public/resume/Gowsalya-Ganesan-Resume.pdf
```

`RESUME_AVAILABLE` is set to `true` in `src/data/portfolioData.ts`. To replace the resume later, overwrite `public/resume/Gowsalya-Ganesan-Resume.pdf` and rebuild.

## Adding Your LinkedIn URL (Optional)

Once your verified LinkedIn URL is ready, set `linkedinUrl` in `src/data/portfolioData.ts` and render it in the Hero/Contact sections.

## Deploying to Vercel

1. Push this repository to your GitHub account (e.g. `https://github.com/gowsalyaganesan163`).
2. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
3. Import your GitHub repository.
4. Confirm the Vite settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**.
6. `vercel.json` is included so client-side routes such as `/projects` resolve cleanly on page refresh.

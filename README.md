# hani-el-khalfi.vercel.app

Personal site of Hani El Khalfi, backend engineer (payments & fintech APIs).

## Stack
Next.js 16 (App Router, static) · React 19 · Three.js / React Three Fiber · TypeScript · Tailwind CSS 4 · next-themes · lucide-react

## The 3D ride
The homepage opens with an interactive 3D neighborhood (`src/ride/`, React Three Fiber): ride a scooter, check in at each shop to open a project. Layout lives in `src/ride/world.ts`. Add `?debug` to the URL to expose `window.__rideGo(x, z)` for automated tests.

## Editing content
All text lives in `src/content/site.ts`: profile, projects (case studies), experience, skills, education.
Case-study pages are generated from `projects` at `/work/<slug>`.

Replace the resume at `public/resume/Hani_El_Khalfi_Resume.pdf` when it changes.

## Run
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```


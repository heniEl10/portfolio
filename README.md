# hani-el-khalfi.vercel.app

Personal site of Hani El Khalfi, backend engineer (payments & fintech APIs).

## Stack
Next.js 15 (App Router, static) · React 19 · TypeScript · Tailwind CSS 4 · next-themes · lucide-react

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

Images and PDFs are stored with Git LFS (`.gitattributes`); enable LFS in the Vercel project settings.

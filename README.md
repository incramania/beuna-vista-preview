# Beuna Vista — HR, Accounts & Operations Preview

Responsive Next.js UI preview based on the supplied developer blueprint.

## Local development

```bash
npm install
npm run dev
```

## GitHub Pages deployment

This repository uses a Next.js static export and GitHub Actions. In repository Settings → Pages, select **GitHub Actions** as the build and deployment source. Pushes to `main` then build and publish the site automatically.

The preview uses demonstration data only. Authentication, database, API workflows, payroll calculations, file storage, notifications, and audit logging are not implemented. Do not use real employee or payroll data.

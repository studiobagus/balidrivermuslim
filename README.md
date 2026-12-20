# Bali Driver Muslim

A modern, responsive website for a Muslim-friendly private driver and car rental service in Bali.

## Technology

- Next.js 15 App Router
- TypeScript (strict mode)
- React 19
- Tailwind CSS
- Lucide icons
- Static export for GitHub Pages

## Requirements

- Node.js 20.9 or newer
- npm

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Quality checks

```bash
npm run typecheck
npm run lint
npm run build
```

The static production website is generated in `out/`.

## GitHub Pages

The project includes a GitHub Actions workflow at `.github/workflows/deploy.yml`. It builds the static site and deploys the `out/` directory when commits are pushed to `main`.

In the repository, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions**.

Expected project-site URL:
https://studiobagus.github.io/balidrivermuslim/

## Before launch

1. Replace the placeholder WhatsApp number and email in `src/lib/site.ts`.
2. Confirm vehicle categories, passenger capacities and luggage details.
3. Add approved real fleet photos and business contact details.
4. Review all copy and legal/business information before public launch.

# Ruixin Feng (Steven) Portfolio

Modern static portfolio website for Ruixin Feng (Steven), focused on software engineering, AI/LLM evaluation, SDET automation, data/GenAI systems, and industrial operations technology.

## Tech Stack

- Vite
- React
- TypeScript
- Tailwind CSS
- GitHub Pages deployment through GitHub Actions

## Local Development

```bash
npm install
npm run dev
```

Build locally before publishing:

```bash
npm run build
```

## Editing Content

Most site content lives in `src/data/profile.ts`.

Update that file to edit:

- Hero name, headline, intro, and CTAs
- About highlights
- Career timeline entries
- Featured projects and project details
- Skill groups
- Resume download buttons
- Contact links

The phone number is intentionally not included in site data. Add it only if you intentionally want it public.

## Resume PDFs

Public resume files live in `public/resume/`.

The main resume button expects:

```text
public/resume/Steven_Feng_Master_Resume.pdf
```

Specialized resume buttons are currently marked as Coming Soon in `src/data/profile.ts`. Add PDFs to `public/resume/` and set each link's `href` when ready.

Do not add private documents such as passport, visa, I-20, reimbursement records, private disputes, or screenshots containing sensitive information.

## GitHub Pages Deployment

The workflow in `.github/workflows/deploy.yml` builds the site and deploys `dist/` to GitHub Pages when changes are pushed to `main`.

The Vite config automatically supports both GitHub Pages patterns:

- User site: `https://<github-username>.github.io/`
- Project site: `https://<github-username>.github.io/<repo-name>/`

After pushing to GitHub:

1. Open the repository settings.
2. Go to Pages.
3. Set the source to GitHub Actions.
4. Push to `main` and wait for the deploy workflow.

## Custom Domain Later

For a custom domain, add the domain in GitHub Pages settings and create the required DNS records with your domain provider. If needed, add a `public/CNAME` file containing only the custom domain.

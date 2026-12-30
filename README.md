# Nadee Hewapathirana — Portfolio

An editorial, responsive portfolio for Nadee Hewapathirana. Phase 1 of the redesign is implemented; the remaining research, publication, and project case-study work is tracked in [PORTFOLIO_PLAN.md](PORTFOLIO_PLAN.md).

## Run locally

Requires Node.js. No production packages are needed.

```bash
npm run dev
```

Open http://127.0.0.1:8000/portfolio/ to test the same repository base path used by GitHub Pages.

```bash
npm run check
```

## Structure

- `index.html`: semantic page and metadata
- `style.css`: design system, layout, animations, responsive styles
- `main.js`: navigation, project rendering/filtering, scroll effects
- `data/portfolio.js`: reusable public project and skills content
- `images/`: public image and CV assets
- `scripts/dev-server.cjs`: local static server
- `refereces/`: private, ignored source documents and design references

GitHub Pages can serve the site directly from the repository root at `/portfolio/`; all site assets use relative paths. No build step is required.

## Content and privacy

The public CV at `images/My_Resume.pdf` omits academic referees. Private source documents in `refereces/` and temporary verification tooling in `.pdf-tools/` are excluded by `.gitignore`. Project cards currently label their artwork as conceptual until safe application screenshots are verified. Public repository links are included only where checked. The contact action uses email, with no fake form submission.

Do not push or deploy without Nadee's approval.

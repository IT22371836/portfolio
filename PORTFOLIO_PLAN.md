# Portfolio redesign plan

## Current state and decisions

- Original portfolio remains in Git history at commit `667487b`. This working tree is the redesign; do not push or deploy without Nadee's approval.
- Existing site is a static, single-page HTML/CSS/JavaScript project with no application dependencies or build pipeline. GitHub Pages serves it from `/portfolio/`.
- Keep the static architecture for Phase 1. It already suits GitHub Pages and avoids a migration before the content and interactions are verified. Reassess React/Vite only if later phases become difficult to maintain in vanilla JS.
- Put reusable, public portfolio content in `data/portfolio.js` as later phases are implemented. Keep private reference PDFs, certificates, and drafts under the ignored `refereces/` folder.
- Visual direction: editorial typography, near-black and charcoal surfaces, burgundy and muted rose accents, restrained motion, accessible contrast. The reference collage is inspiration, not a template to copy.
- Source of truth: Nadee's supplied CV and local research/publication documents, then public repositories. Never infer personal contributions from a group repository alone.

## Progress

- [x] Inspect local structure, assets, Git state, design reference, and provided repository links.
- [x] Read and cross-check CV, research paper, available conference abstract/certificate, ICAC presentation certificate, and design reference collage.
- [x] Phase 1: architecture, design tokens, responsive navigation, hero, and accessible core motion.
- [ ] Phase 2: About, professional experience, education, memberships, and skills.
- [ ] Phase 3: verified project data, filters, preview assets, and expanded case studies.
- [ ] Phase 4: Weda.lk research architecture, individual contribution, publications, and verified document links.
- [ ] Phase 5: contact, animation refinement, responsive polish, SEO, accessibility, performance, and final link review.
- [ ] Build/test or static validation, desktop/mobile visual review, and GitHub Pages base-path verification.
- [ ] Review public assets and ask approval before any push or deployment.

## Verification notes

- The supplied `VIHI-HRM-Backend` repository is publicly reachable and its README identifies Node.js, Express, TypeScript, and MongoDB. This verifies a repository stack, not Nadee's individual work.
- The `RP26-IT-072` and `VIHI_HRM_CORE` links need another access check before public project descriptions are finalized.
- The old public resume contained referee details. `images/My_Resume.pdf` is now a new two-page public CV without referees and was rendered and visually checked. The original remains recoverable in Git history.
- The former contact form used a placeholder handler. The current site uses a working mail link; a form is optional in Phase 5.
- All nine project cards now have distinct, optimized, clearly labeled conceptual images (about 100-175 KiB each). Replace them with verified, privacy-safe application screenshots when available during Phase 3.
- The research CTA now reaches a dedicated publications section with four ICCMM/ICAC entries and exact statuses. Phase 4 still needs deeper research content and approved public document links.
- The current Weda.lk card links to the on-page research introduction. The paper documents an offline evaluation on synthetic data and does not establish real-world personalization or provider quality improvements; preserve this nuance in Phase 4.
- Do not publish CV referees, private academic documents, internship credentials, or unapproved certificate scans.

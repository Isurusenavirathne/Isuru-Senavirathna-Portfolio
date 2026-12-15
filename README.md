# Isuru Senavirathna — Personal Portfolio

A lightweight, responsive, single-page professional portfolio built with semantic HTML, CSS and vanilla JavaScript. It is designed for GitHub Pages and does not require a backend, build system or paid hosting.

## Project structure

```text
.
├── index.html                 # Main portfolio and SEO metadata
├── 404.html                   # GitHub Pages not-found page
├── robots.txt                 # Search crawler guidance
├── sitemap.xml                # Public sitemap
├── .nojekyll                  # Disable Jekyll processing
├── LICENSE                    # Copyright notice
├── assets/
│   ├── icons/favicon.svg
│   └── images/social-preview.png
├── css/style.css              # Design system and responsive styles
└── js/main.js                 # Theme, mobile navigation and project filters
```

## Run locally

No dependencies are required.

1. Download or clone the repository.
2. Open `index.html` in a modern browser, or run a local static server from the project directory:
   - Python: `python -m http.server 8000`
   - Node (if installed): `npx serve .`
3. Visit `http://localhost:8000`.

## Deploy to GitHub Pages

1. Open this repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select the `main` branch and the `/ (root)` folder, then save.
4. After GitHub Pages finishes publishing, verify `https://isurusenavirathne.github.io/Isuru-Senavirathna-Portfolio/` and the repository's Pages settings.

Do not enable public deployment until the owner has reviewed and approved all content and the repository visibility.

## Update the content

Most portfolio text is in `index.html`. Edit the relevant section and keep the heading hierarchy semantic (`h1` once, then `h2`, `h3`).

### Add a project

1. Duplicate one `<article class="project-card">` in the `#projects` section.
2. Set `data-category` to `networking` or `software` (or add a new filter and category).
3. Update the title, summary, technologies, feature list and real repository URL.
4. Do not add statistics, ownership claims or functionality that have not been verified.

### Add certifications

Update the credential items in `#credentials`. Include the issuer, exact credential name, issue/expiry status and a public verification URL. Keep expired credentials clearly marked. The current Credly link points to the public profile rather than implying that every listed badge has been independently checked.

### Update professional experience and education

Edit the timeline entries in `#experience`. Add dates, institution names or responsibilities only after confirming the exact information and permission to publish it.

### Update the CV and contact details

A CV download and direct email link are intentionally omitted until an approved public CV and contact address are supplied. Add a CV file under `assets/` and link to it from the contact area only after reviewing it for personal information. Prefer professional contact channels; do not publish a private telephone number or home address.

### Update social links

Search `index.html` for the existing LinkedIn, GitHub and Credly URLs. Replace them with verified public URLs. Update the `sameAs` array in JSON-LD at the same time.

### Change the design system

Edit CSS custom properties at the top of `css/style.css`. The light/dark palettes, typography, spacing and accent colour are centralized there. The theme toggle stores the selected preference in browser local storage; if storage is unavailable, the page still works.

## Accessibility and privacy

- Semantic landmarks, a skip link, keyboard-operable controls and visible focus behavior are included.
- The site respects `prefers-reduced-motion` and does not require animation to understand content.
- No analytics, trackers, third-party fonts or external JavaScript libraries are included.
- Review every public content change for personal or confidential information.
- Project descriptions are deliberately qualified as prototypes/tools where appropriate; calculation outputs require validation against equipment specifications.

## Maintenance checklist

- [ ] Confirm current role and public wording before each major update.
- [ ] Verify credential links and expiry status.
- [ ] Confirm project links still resolve and describe current source accurately.
- [ ] Check mobile navigation, theme toggle and project filters.
- [ ] Check the GitHub Pages deployment status and inspect the live site.
- [ ] Review privacy, accessibility, SEO metadata and broken links.
## Optimization branch (2026-12-15)

Branch `improvement/portfolio-optimization`: raised minimum font sizes for readability, added Open Graph/Twitter social-preview image, removed obsolete keywords meta, fixed 404 asset/home paths for nested URLs under the GitHub Pages project path, and hardened theme/menu JavaScript (stored-theme validation, null checks, Escape-to-close with focus restoration). See `FINAL-REPORT.md` for the evidence-based audit summary. No owner content was added or changed.

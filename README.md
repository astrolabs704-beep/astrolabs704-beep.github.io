# AstroLabs website

Production-ready static website for AstroLabs, built with Astro and TypeScript. It generates a fast, indexable page for the studio and every published application, with no backend, analytics, cookies or paid dependencies.

## Local development

```bash
npm install
npm run dev
```

Build and verify the production output:

```bash
npm run check
npm run build
npm run test:links
```

## Architecture

- `src/data/apps.ts` — typed product catalogue, featured flags, pricing labels, store links and offer configuration
- `src/pages/` — homepage, supporting pages and the dynamic app-page route
- `src/components/` — shared header, footer and app card
- `src/layouts/BaseLayout.astro` — metadata, structured data, theme initialization and shared shell
- `src/styles/global.css` — tokens, responsive design and accessibility behavior
- `public/assets/apps/` — locally stored official App Store icons and screenshots
- `.github/workflows/deploy.yml` — GitHub Pages build and deployment

## Add or update an app

1. Add or edit one object in `src/data/apps.ts`.
2. Put the official icon at `public/assets/apps/SLUG/icon.png`.
3. Put official screenshots in the same directory and reference them in the app object.
4. Never invent features, ratings, testimonials, release notes or prices. Re-check the official listing.
5. Run all three verification commands above.

Featured homepage apps are controlled with `featured: true`. Published apps are represented by entries in `apps`; removing an entry also removes its generated landing page.

## Promotions

The New Year campaign uses `src/data/sale.ts`. Each row ends with the free
and paid status, in that order. Allowed values are `Upcoming`, `Available`,
`Fully Claimed` and `Expired`. Rebuild and deploy after editing a status.
The campaign opens at midnight IST on January 1, 2027 and closes at midnight
Pacific Time at the start of February 28, 2027. The browser applies those
schedule limits to all claim buttons. App Store Connect controls actual code
eligibility and redemption capacity.

The `offer` object in `src/data/apps.ts` controls the offer page. It is intentionally disabled. Before enabling it, verify the code, exact eligibility, expiration and redemption URL, then set `enabled: true`. Expired offers should be disabled during the same update.

## Prices and releases

The store listing remains the source of truth. Keep price labels conservative when in-app purchase pricing cannot be fetched reliably. Release dates and versions on What's New must come from an official listing; do not write a changelog without a verified source.

## Deployment to GitHub Pages

1. Sign in to the separate AstroLabs GitHub account.
2. Confirm the account with `gh auth status` before creating or pushing anything.
3. Create a public repository named exactly `USERNAME.github.io` under that account.
4. The build generates the sitemap URL in `robots.txt` from the configured site URL.
5. Initialize Git without personal author metadata, commit, and push to `main`.
6. In repository **Settings → Pages**, select **GitHub Actions** as the source.
7. The workflow builds and publishes the site at `https://USERNAME.github.io/`.

Do not push until the intended account and repository have been shown and confirmed. The Astro configuration derives the production URL from `GITHUB_REPOSITORY_OWNER` during CI.

## Custom domain and Search Console

For a custom domain, set `site` in `astro.config.mjs`, add `public/CNAME`, and configure the DNS records recommended by GitHub. Then add the canonical domain as a Google Search Console domain property and submit `/sitemap-index.xml`. Search Console verification can use a DNS TXT record without adding scripts to the site.

## Content still needed before public launch

- Confirmed AstroLabs support email or support URL
- Legal review of the draft website terms
- Confirmed PageVale offer eligibility and redemption details, if the offer should be enabled
- Final AstroLabs GitHub username

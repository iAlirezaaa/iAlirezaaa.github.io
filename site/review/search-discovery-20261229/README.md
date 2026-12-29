# Search and AI discovery — 29 December 2026

## Changes
- Stable canonical slash routes for navigation, locale switches, and project query links; matching metadata and JSON-LD after a client-side route change.
- Shared bilingual profile text and project credits are visible in the interactive portfolio and initial crawlable HTML. The same Person ID is used throughout. Profile, work, contact and systems pages have distinct page schema types. Publications are linked as related properties, not Person.sameAs.
- Add the publicly announced ESPOIR co-director credit (with Samaneh Rasoul; source: public [LinkedIn profile/activity](https://ae.linkedin.com/in/ialirezaaa)); no award, selection or unpublished work claimed.
- Direct author link on published Persian blog pages; Article author URL points to the Persian about page. Existing source text, citations and dates are preserved.
- Sitemap keeps canonical discovery URLs and reciprocal language alternates. Omit speculative build-date lastmod for portfolio/realm; preserve known article dates. No change to existing permissive search/training crawler settings.

## Verification
Run npm ci in site and garden, then site npm run lint, npm run build, node scripts/postbuild.mjs, node scripts/validate-site.mjs, node scripts/verify-blog-garden.mjs, node scripts/verify-blog-discovery.mjs.
Actual local browser smoke checked the 390 × 844 and 1440 × 900 layouts, locale switches, the ESPOIR query and author link with scripts disabled. Final publication and indexing are separate gates.

References: [Google AI search optimization](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [OpenAI search crawler controls](https://developers.openai.com/api/docs/bots). No ranking or answer placement is promised.

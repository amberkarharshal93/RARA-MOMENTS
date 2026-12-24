# Corporate Catalogue Audit

**Audit status: incomplete — supplier rate limits blocked exhaustive product-gallery and collection pagination checks.**

## Catalogue and image counts

| Check | Result |
| --- | ---: |
| Existing corporate records before supplier import | 314 (306 catalogue selections and 8 curated cross-listed products) |
| Supplier products found in 14 all-products pages | 326 |
| Supplier product detail pages with gallery read | 91 |
| Supplier product detail pages blocked by HTTP 429 | 235 |
| Supplier products needing detail-gallery review | 235 |
| Source image URLs recorded and mapped to local files | 367 |
| Local supplier image files present | 474 |
| Local supplier image files without a source manifest entry | 107 |
| Existing corporate images replaced with a verified supplier match | 0 |
| Existing corporate records still needing verified supplier-photo matching | 314 |
| New supplier products missing a primary local image | 0 |
| Referenced image paths missing on disk | 0 |
| Duplicate file contents | 8 |

The 326 discovered supplier products all have a local primary image. For the 235 products whose detail pages returned HTTP 429, the primary image comes from the supplier listing card; additional gallery images could not be checked. The 107 local files that lack manifest entries are listed in `public/images/suppliers/giftsandbeyond/source-image-manifest.json`; they are not silently attached to products because their original source URLs could not be verified. Eight local files have byte-for-byte duplicates under another filename; the images were retained and are not used as separate catalogue records.

## Corporate collections

The collection counts below are overlapping title-based tags applied to the 326 supplier records. They are not counts from independently crawled supplier collection pages.

| RARA Moments collection | Tagged supplier products |
| --- | ---: |
| Employee Joining Kits | 322 |
| Executive Gift Sets | 29 |
| Corporate Hampers | 6 |
| Custom-Branded Gifts | 241 |
| Festive Corporate Gifts | 6 |
| Corporate Drinkware & Office Essentials | 301 |

## Existing RARA Moments records

No existing product name exactly matched a supplier product name, so no supplier image replacement was verifiable. The 314 existing corporate records retain their current RARA Moments images; their paths were checked and all resolve locally. Non-corporate images were not changed. The 314 records still need product-by-product supplier matching if replacement is required.

## Supplier crawl limits

- The supplier all-products pagination was read across 14 pages and yielded 326 distinct product handles.
- 21 supplier collection paths were identified, but collection-level pagination was not exhaustively crawled.
- 235 product detail requests returned HTTP 429 despite retries. A sequential retry was stopped after confirming that repeated rate limiting made the remaining crawl impractical in this session.
- The image manifest records product name, source page URL, source image URL, local filename and collection tags for the 367 mapped image files.

## Validation

- TypeScript check and Vite production build: passed.
- Missing primary images among supplier products: 0.
- Missing local paths among existing corporate images: 0.
- Duplicate IDs among supplier products: 0.
- Duplicate file contents in the supplier image directory: 8 duplicate paths across 466 unique image contents.
- Existing browser checks earlier in the session covered the corporate route, title search, category filter, quote add/remove and persistence, and enquiry form fields. The browser bridge timed out when reconnecting to the local preview server in the final pass, so a fresh 375px viewport check and WhatsApp hand-off were not confirmed in that pass.

## Publication

- Production build: passed locally with `pnpm run build` (TypeScript check and Vite build).
- Catalogue implementation commit: `4735d0577f06550fbc43521a307df6cf3d9e6b11`, pushed to `main`.
- GitHub Actions run `51636130406`: completed successfully for the catalogue implementation commit.
- Live website: the homepage and `/#/corporate` route loaded after publication. The corporate page displayed all six collection links, the 337-item combined catalogue, category filter, quote actions and corporate enquiry form.
- Scope limitation: supplier collection pagination and 235 detail-page galleries remain unverified due to HTTP 429 responses, as detailed above. The live verification confirms deployment, not exhaustive supplier image completion.

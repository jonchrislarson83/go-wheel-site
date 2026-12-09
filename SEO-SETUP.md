# SEO Setup for Go Wheel with Jon (v53)

Plain-language guide. The site is still in development and is set to stay OUT of search engines until you flip one switch.

## 1. What changed in v53
- Every page has its own title, description, canonical address, social sharing tags and structured data (JSON-LD). Most of this already existed. v53 tightened titles and descriptions on all hand-built pages.
- New default social sharing image (1200 x 630): `public/images/social-default.jpg`. Articles still use their own photo.
- New file `public/_headers` keeps the pages.dev address and Cloudflare preview deployments out of Google, even after the real domain goes live.
- `robots.txt` no longer lists the sitemap until you launch.
- Articles now show a short "Written by Jon Larson" box with a link to About Jon. Dates stay in the line under the title.
- Listing pages (Resources, Trail reviews, Tech articles and so on) are marked as CollectionPage. The About page is marked as a ProfilePage for Jon Larson.
- Video previews load the real YouTube player only when someone clicks them. This speeds up pages. Without JavaScript the picture links to YouTube.
- Google Analytics is prepared but OFF (no ID yet).
- Trail reviews link to the trail map and the Permits & Conditions page. The event calendar links to clubs and trail reviews.

## 2. Where things live
- Website address: `site.config.mjs` (top of the project). One line.
- Launch switch, analytics ID, Search Console code, default share image: `src/data/site.ts`.
- All page tags and structured data: `src/layouts/Base.astro`. Article data: `articleLd` in `src/lib/content.ts`. Article template: `src/components/content/ContentPage.astro`.
- Sitemap: `src/pages/sitemap.xml.ts`. Hand-built pages are listed in `src/data/taxonomy.ts` (`staticPaths`). Articles, trails and events are added automatically.
- Development protection: `public/_headers` and the INDEXABLE switch.

## 3. Adding SEO to future articles
Nothing extra. Write the article with a `title`, a `description` (aim for 140 to 160 characters), `date`, and a cover photo if you have one. The page then gets a canonical address, sharing tags, Article data, breadcrumbs, the author box and a sitemap entry. Set `updated:` only when you really change the article. A YouTube video in the front matter `videos:` list gets VideoObject data automatically when YouTube's own feed gives its title and date. A brand new hand-built page needs one line added to `staticPaths` in `src/data/taxonomy.ts`.

## 4. Setting the permanent domain
1. Buy and connect the domain in Cloudflare Pages (Custom domains).
2. Open `site.config.mjs` and change `SITE_URL` to the new address (https, no trailing slash).
3. Commit. Canonicals, sitemap, sharing tags and structured data all use that one value.
I have not guessed or entered any domain.

## 5. Turning on indexing at launch
1. In `src/data/site.ts` change `INDEXABLE = false` to `true`.
2. Also set `SHOW_BUILD = false` to hide the build label.
3. Commit, wait for Cloudflare to finish, then view the source of the home page on the NEW domain and confirm there is no `noindex` tag.
The pages.dev address and preview links stay noindex because of `public/_headers`. After launch, confirm the real domain does not return an `X-Robots-Tag: noindex` header (the rules only match pages.dev).

## 6. Keeping development noindex
While INDEXABLE is false every page has a noindex tag, and pages.dev/preview hosts also send a noindex header. Do not block the site in robots.txt: Google has to be able to read the noindex.

## 7. Google Analytics (later)
1. Create the Google Analytics 4 property after the domain is live.
2. Paste the measurement ID (G-XXXXXXXXXX) into `GA_MEASUREMENT_ID` in `src/data/site.ts`.
3. It only loads when INDEXABLE is true, so development and previews never send data.
4. Before you turn it on: decide on a cookie or consent notice (some visitors, such as those in the EU or California, may require one) and update the Privacy page (see LEGAL-SETUP.md section 9). The Privacy page currently says Google Analytics is planned but not enabled. That must change when you turn it on.
Alternative already built in: Cloudflare Web Analytics (`CF_ANALYTICS_TOKEN`), which is free and cookie-free.

## 8. Search Console
1. Add the property for the new domain at search.google.com/search-console.
2. Choose the HTML tag method and paste only the `content` value into `GSC_VERIFICATION` in `src/data/site.ts`. Commit and press Verify.
3. Submit `https://YOUR-DOMAIN/sitemap.xml` under Sitemaps. Do NOT submit the pages.dev sitemap.

## 9. Testing
- Structured data: search.google.com/test/rich-results (paste a live page address) or validator.schema.org.
- Social previews: paste a page into Facebook Sharing Debugger, or send the link in Slack or a text. Check the title, picture and description.
- Speed: pagespeed.web.dev with a live page address (mobile first).

## 10. Outstanding SEO issues
- No real build has been run in my workspace, so the first Cloudflare build is the first test of all v53 code. If it fails, send me the error.
- `logo600.png` and `favicon.png` are referenced but I cannot see your GitHub repo. Confirm both exist in `public/images` (open /images/logo600.png and /images/favicon.png on your pages.dev site).
- The default share image uses one of your hero photos with the site name. Replace `public/images/social-default.jpg` with a design you like any time (keep 1200 x 630).
- Images: existing photos already use Astro image optimization and lazy loading. I did not change image files. Alt text is set by article front matter and `src/data/photo-info.ts`. Some photos may still need better alt text.
- All YouTube videos now use the click-to-play preview, including `::youtube[ID]` videos inside article text. The trail map pop-ups still load the player when a pin opens.
- Internal links were added only where a clear fit existed (trail reviews, event calendar). Old articles were not rewritten.
- Event structured data covers only events with real dates in the calendar.

## 11. Final launch checklist
- [ ] Domain bought and connected in Cloudflare Pages
- [ ] `SITE_URL` updated in `site.config.mjs`
- [ ] `INDEXABLE` set to true, `SHOW_BUILD` set to false
- [ ] Contact form key (`WEB3FORMS_KEY`) filled in
- [ ] Home page source on the new domain has no noindex; pages.dev still does
- [ ] `logo600.png`, `favicon.png` and `social-default.jpg` load
- [ ] Spot-check 5 pages with the Rich Results Test
- [ ] Search Console verified, sitemap submitted
- [ ] Analytics ID added and Privacy page updated (optional)
- [ ] Check every external link flagged in the v52 notes

## 12. v56 additions: titles, images, fonts

**Search titles and descriptions without changing visible titles**
- Articles: add optional `seoTitle:` to the front matter (about 50 to 60 characters). The visible page title does not change.
- Any page: add an entry to `src/data/seo-overrides.ts` (keyed by path) with `title` and/or `description` (description 160 characters or less). Base.astro applies it centrally.
- The brand " | Go Wheel with Jon" is added only when the whole title stays within 60 characters. Long descriptions are trimmed at a sentence boundary.
- Event pages build their title (name plus date) and description from the calendar data automatically. A longer `note` (70+ characters) is used as the description.

**Images**
- Before uploading photos, resize to about 1600px wide max and compress. For files in `public/images`, run `npm run optimize:images` to see anything over 250 KB, and `npm run optimize:images -- --write` to compress in place (needs the dependencies installed, so run it locally or in a build environment).
- Photos in `src/assets` are resized and converted to WebP automatically by the build.
- Homepage: only the first hero slide loads at once; the rest load after the page finishes loading.

**Fonts (self-hosted at build time, v57)**
`scripts/fetch-fonts.mjs` runs before every build (npm `prebuild`). It downloads Barlow Condensed and IBM Plex Sans (free, SIL Open Font License) from Google Fonts into `public/fonts/` with a hash in each file name, and writes `src/data/fonts.generated.json`. Base.astro then inlines the `@font-face` rules and preloads the two main files. If the download fails for any reason, the script exits quietly and the site loads fonts from Google exactly like before. Check the Cloudflare build log for the line `fetch-fonts: saved 5 font files` (success) or `fetch-fonts: skipped` (fallback). To change fonts, edit CSS_URL in the script.

**Image variants (v57)**
- YouTube thumbnails in cards use `components/Thumb.astro`: 320x180 WebP with JPG fallback.
- Rig card photos: `public/images/rigs/<name>-480.webp` and `-800.webp` are small copies for cards. The full-size files are untouched for build pages. Add the same two sizes when you add a new rig photo to `data/rigs.ts`.
- Header and footer logo: `public/images/logo-header.webp` (small copy). The original `logo600.png` stays for structured data and social sharing.

**Caching**
`public/_headers` caches `/_astro/*` and `/fonts/*` as immutable (their names change with content), and `/images/*` for 7 days. HTML is not cached long.

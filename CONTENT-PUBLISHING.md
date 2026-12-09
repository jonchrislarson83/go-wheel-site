# Go Wheel with Jon: Publishing Guide

You can publish an article without a coding session. An article is a **folder**. You copy the folder into the site, change one word, and commit. Cloudflare does the rest.

---

## 1. The quick version

1. Get a finished article folder from ChatGPT or Claude (see section 12 for the request to send).
2. Copy the folder into the right place under `src/content` (section 2).
3. Open `index.md` and look at it. Check the photos are in the folder.
4. Preview it (section 8).
5. Change `draft: true` to `draft: false`.
6. Commit and push in GitHub Desktop. Wait 1 to 2 minutes. It is live.

A new article is **always hidden until you write `draft: false`**. If you forget the line, it stays hidden. That is on purpose.

---

## 2. Where each kind of article goes

All articles live in `src/content`. One folder per article. The Markdown file inside is always named `index.md`.

| What you are publishing | Folder | Web address |
| --- | --- | --- |
| Technical article | `src/content/technical/<category>/<article-name>/` | `/technical/<category>/<article-name>` |
| Wrenching or installation guide | `src/content/guides/<article-name>/` (or `guides/<category>/<article-name>/`) | `/wrenching/<article-name>` |
| Rig build | `src/content/rig-builds/<article-name>/` | `/rig-builds/<article-name>` |
| Trail review | `src/content/trail-reviews/<trail-slug>/` | `/trails/<trail-slug>` (shown on the trail page) |
| Camping gear review | `src/content/camping-gear/<article-name>/` | `/camping-gear/<article-name>` |
| Product comparison | `src/content/comparisons/<article-name>/` | `/comparisons/<article-name>` |
| Weekly news report | `src/content/news/<yyyy-mm-dd>-weekly-report/` | `/news/<yyyy-mm-dd>-weekly-report` |
| Off-road event | `src/content/events/<event-name>/` | `/events/<event-name>` |

Example:

```text
src/content/technical/suspension/jeep-caster-and-pinion-angles/
  index.md
  cover.webp
  caster-diagram.webp
  pinion-angle.webp
  front-axle.webp
```

### Technical categories

The `<category>` folder must be one of these exactly:

`steering`, `suspension`, `axles`, `differentials-lockers`, `gears`, `drivetrain`, `driveshafts`, `transfer-cases`, `engines`, `cooling`, `brakes`, `electrical`, `wheels-tires`, `recovery-equipment`, `maintenance`, `diagnostics`, `fabrication`

The category list lives in `src/data/taxonomy.ts`. A category page and its count appear on their own as soon as the first article is published in it. Empty categories get no page.

### Naming rules

- Folder names use **lowercase letters, numbers and hyphens only**. No spaces, capitals or underscores. The folder name becomes the web address, and Cloudflare treats `Cover.JPG` and `cover.jpg` as different files.
- Name articles after what they are about: `jeep-caster-and-pinion-angles`.
- Photo names follow the same rule: `caster-diagram.webp`.
- Never change the folder name of a published article, because the web address changes with it.

---

## 3. The top of the file (front matter)

`index.md` starts with a block between two lines of `---`. This is the article's information. Copy a ready-made one from `content-templates/`.

### Required (3 fields)

| Field | Example |
| --- | --- |
| `title` | `"Caster and pinion angles on a lifted Jeep"` |
| `description` | `"One or two sentences. Shown on cards, in search and on Google."` |
| `date` | `2026-12-03` (year-month-day) |

### Strongly recommended

| Field | Meaning |
| --- | --- |
| `draft` | `true` hides it. `false` publishes it. Leaving it out counts as `true`. |
| `category` | Technical articles: must match the folder name. |
| `tags` | `[caster, pinion-angle]`. Lowercase. Use hyphens for spaces. |
| `vehicles` | Any of `xj`, `tj`, `jk`, `jlur`, `wagoneer`, `raptor`, `universal`. |
| `cover` and `coverAlt` | The featured photo and its description (see section 4). |

### Optional

| Field | Meaning |
| --- | --- |
| `author` | Defaults to Jon Larson. |
| `updated` | "Last updated" date. Add it when you edit an article. |
| `subcategory` | Free text, shown on the page. |
| `difficulty` | `beginner`, `intermediate` or `advanced`. |
| `featured` | `true` puts it first on the homepage list and the directory. |
| `readingTime` | Minutes. Worked out for you when left out. |
| `coverPos` | Focal point, such as `"50% 30%"`. See section 4. |
| `coverCaption` | Caption under the featured photo. |
| `gallery` | More photos shown in a gallery (section 4). |
| `videos` | YouTube IDs or links (section 5). |
| `specs` | A specification table. |
| `comparison` | A side-by-side table (section 6). |
| `products` | Product and affiliate links (section 7). |
| `affiliateDisclosure` | `true` forces the disclosure to show. It shows automatically when there are `products` or `#aff` links. |
| `sources` | A "Sources and references" list. |
| `calculators` | Related calculators, such as `[gear, tire]`. IDs are in `src/data/calculators.ts`. |
| `related` | Other articles to link, such as `["technical/steering/death-wobble-basics"]`. Related articles are also picked automatically by category, vehicle and tags. |
| `toc` | `false` hides the table of contents. It appears by itself when there are 3 or more `##` headings. |

Special fields: `rig` (rig builds: a key from `src/data/rigs.ts`, which makes the rig card link to the build), `trail` (trail reviews: a slug from `src/data/trails.ts`), `season`, and for events `eventDate`, `eventEnd`, `location`, `eventTime`, `eventUrl`.

A misspelled field name stops the build and tells you which one. That is on purpose, so a typo like `tagz:` is not silently ignored.

---

## 4. Photos and diagrams

- Put photos **in the article folder**, next to `index.md`. JPG, PNG and WebP all work.
- The site makes small, medium and large versions automatically and loads photos below the top of the page lazily. Do not resize them by hand. Photos around 1600 to 2400 pixels wide are plenty.
- **Featured photo:** `cover: ./cover.webp` and `coverAlt: "What the picture shows"`. `coverAlt` is required whenever there is a cover.
- **Focal point:** `coverPos: "50% 30%"` means 50 percent from the left and 30 percent from the top. It decides what stays visible when the photo is cropped into a card. The article page itself shows the whole photo uncropped.
- **Inline photo in the text:**

```markdown
![What the picture shows](./front-axle.webp)
*Figure 1. Caption goes on an italic line directly under the picture.*
```

- **Gallery** (a grid of photos at the bottom):

```yaml
gallery:
  - image: ./photo-2.webp
    alt: "What it shows"
    caption: "Optional caption"
```

- **Technical diagrams** are pictures. Save them as PNG, WebP or SVG in the folder and use them like any inline photo. Use the caption line to say what to look at.
- A cover is **not required**. Without one, cards show a plain branded block with the category name.
- Only use photos that are really yours or that you have permission to use. The site never makes up photos of your vehicles or tests.

---

## 5. YouTube videos

At the top of the article, in the front matter. Use the 11-character ID or the full link:

```yaml
videos:
  - dQw4w9WgXcQ
  - id: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    title: "Optional caption"
```

Or in the middle of the text, on a line by itself:

```markdown
::youtube[dQw4w9WgXcQ]
```

A video ID that is not valid is reported with the article's name.

---

## 6. Tables, steps, notices

**Table in the text:**

```markdown
| Part | Torque |
| --- | --- |
| [value] | [value] |
```

**Specification table** (front matter):

```yaml
specs:
  - { label: "Time needed", value: "2 hours" }
```

**Comparison table** (front matter). Every row needs one value per column:

```yaml
comparison:
  columns: ["Product A", "Product B"]
  rows:
    - { label: "Price", values: ["$100", "$120"] }
```

**Numbered steps:** start each line with `1.`, `2.`, `3.`

**Notices:** a quote that starts with a bold word. Choices: `Note`, `Tip`, `Warning`, `Caution`, `Danger`, `Safety`.

```markdown
> **Warning:** Use jack stands. Never work under a vehicle held only by a jack.
```

**Headings:** use `##` for sections and `###` for sub-sections. The title is already the top heading, so do not use a single `#`. The table of contents is built from these headings.

---

## 7. Affiliate links

Two ways:

1. **A product list** (front matter). Links are marked as sponsored and the disclosure shows automatically:

```yaml
products:
  - { name: "Product name", url: "https://amzn.to/example", note: "Why I use it", price: "$99" }
```

2. **A link in the text.** Add `#aff` to the end of the address:

```markdown
I use [this strap](https://amzn.to/example#aff) for recoveries.
```

The `#aff` part is removed and the link is marked `rel="sponsored"`, opens in a new tab, and the affiliate disclosure shows at the bottom of the article.

---

## 8. Previewing an article

**Drafts never show on the live site, in search or in the sitemap.** To see a draft:

### Option A: a Cloudflare preview (no software needed)

1. In GitHub Desktop: **Branch > New Branch**. Name it `new-article`.
2. Copy the article folder in, commit, then click **Publish branch**.
3. In Cloudflare Pages, open the project > **Deployments**. A preview deployment for `new-article` appears with its own web address. Open it. Drafts are visible there, marked with a DRAFT banner and a "noindex" tag.
4. When it looks right, switch back to the `main` branch, then **Branch > Merge into current branch**, choose `new-article`, and push.

One-time setup for this (section 14).

### Option B: on your computer

Needs Node.js installed. In a terminal in the project folder: `npm install`, then `npm run dev`, then open the address it prints. Drafts show automatically.

Either way, check: the text, the pictures, the table of contents, the caption lines, the links, the phone width.

---

## 9. Publishing

1. Open `index.md` and change `draft: true` to `draft: false`.
2. Optional: `featured: true` to put it first on the homepage.
3. In GitHub Desktop, tick the changes, write a short summary such as "Publish caster article", click **Commit to main**, then **Push origin**.
4. Cloudflare builds the site. In about 1 to 2 minutes the article is live.

The article then appears automatically on its own page, in its category page, in the technical article directory, in its tag and vehicle pages, in site search, in the sitemap, in related-article lists, and on the homepage when it is featured (or among the newest).

## 10. Editing a published article

Change the text or photos in the folder. Add `updated: 2027-01-20` to the front matter so "Last updated" shows. Commit and push. Do not rename the folder.

## 11. Unpublishing

Change `draft: false` back to `draft: true`, commit, push. It disappears from the site, search and sitemap. The folder stays in your project in case you publish it again. (To delete it for good, delete the folder.)

Note: Google may keep showing the old page for a while. That fades by itself.

---

## 12. Prompts to give ChatGPT or Claude

Paste this first, then your request. Replace the `[brackets]`.

```text
You are writing an article for the Go Wheel with Jon website, a static Astro site. Deliver a COMPLETE ARTICLE FOLDER.

OUTPUT
1. The full text of index.md, ready to save.
2. A list of every photo or diagram file the article uses, with the exact filename, what it should show, and suggested alt text. I will supply the photos. Do not describe photos you have not been given as if they exist.

RULES FOR index.md
- Start with front matter between --- lines using ONLY these fields: title, description, date (YYYY-MM-DD), draft (always true), category, subcategory, tags (lowercase, hyphens), vehicles, difficulty (beginner, intermediate or advanced), cover (./cover.webp), coverAlt, coverPos, gallery (image, alt, caption), videos, specs (label, value), comparison (columns, rows), products (name, url, note, price), sources (title, url), calculators, related.
- category must be exactly one of: steering, suspension, axles, differentials-lockers, gears, drivetrain, driveshafts, transfer-cases, engines, cooling, brakes, electrical, wheels-tires, recovery-equipment, maintenance, diagnostics, fabrication.
- vehicles may only be: xj, tj, jk, jlur, wagoneer, raptor, universal.
- Body uses ## and ### headings only (never a single #). Numbered steps use 1. 2. 3.
- Inline photos: ![alt text](./filename.webp) followed on the next line by an italic caption such as *Figure 1. Caption.*
- Safety notices: > **Warning:** text   (also Note, Tip, Caution, Danger, Safety)
- Tables use normal Markdown pipe tables.
- Folder and file names: lowercase letters, numbers, hyphens only.
- Internal links use the page address, such as [technical articles](/technical).

CONTENT RULES
- Do not invent specifications, torque values, part numbers, test results, prices, or personal experiences. If a fact is needed and I did not give it, write [CONFIRM: what is needed] so I can fill it in. The site refuses to publish text that still contains [CONFIRM...].
- Use only facts from my notes and from sources you name in the sources list. Give links for anything you rely on.
- Write in plain, practical language for hands-on wheelers.

MY REQUEST
Article type: [technical article / installation guide / rig build / trail review / gear review / comparison / weekly news / event]
Folder: [for example technical/suspension/jeep-caster-and-pinion-angles]
Topic: [what it is about]
Vehicles: [xj, jlur, universal]
My notes and facts: [paste your notes, measurements, what you did and saw]
Photos I have: [list them]
```

Short example request:

```text
Article type: technical article
Folder: technical/suspension/jeep-caster-and-pinion-angles
Topic: Why caster and pinion angle matter after a lift, and how to check them.
Vehicles: xj, jlur
My notes and facts: [paste]
Photos I have: front-axle.webp, caster-diagram.webp
```

---

## 13. If the build fails

1. In Cloudflare Pages, open the project > **Deployments** > the failed one > **View build log**.
2. Scroll to the **CONTENT PROBLEMS** list. Each line starts with the article's folder, then says what is wrong, for example:

```text
technical/suspension/jeep-caster-and-pinion-angles: image "./caster.webp" was not found. Put the file in the same folder and check the spelling and capitals
```

3. Fix that file or folder, commit, push. Your live site stays as it was until a build succeeds.

Common causes:

| Message | Fix |
| --- | --- |
| Unrecognized key(s) in object | A field name is misspelled. Check section 3. |
| Category folder "x" is not a known category | The folder name is wrong. Use the exact list in section 2. |
| front matter says type "x" but it sits in the "y" folder | The article is in the wrong folder, or remove the `type` line. |
| image "./x" was not found | The photo is missing, misspelled or has different capitals. |
| cover needs coverAlt | Add `coverAlt:`. |
| Folder name must use only lowercase letters | Rename the folder. |
| web address is also used by | Two articles share a folder name. Rename one. |
| still contains placeholder text | Replace the `[CONFIRM...]` or `[BRACKET]` text. |
| Invalid date / Expected date | Use `2026-12-03`. |
| not a YouTube ID | The ID must be 11 characters or a full YouTube link. |
| calculator "x" does not exist | Use an ID from `src/data/calculators.ts`. |

**Warnings** (listed at the top of the log under "warning(s)") do not stop the build. They flag things like an internal link that matches no page, or a photo with no alt text.

Problems in a **draft** article only produce warnings for content issues (photos, links, videos), so one unfinished draft cannot block your other articles. Errors in folder names, categories and field names always stop the build.

The one thing this guide cannot promise: the validation was tested with a stand-in for the build tool. The first real build is the real test. If something fails that this guide does not cover, send me the build log text.

---

## 14. One-time setup in Cloudflare (for previews)

1. Cloudflare dashboard > **Workers & Pages** > your project > **Settings** > **Variables and Secrets**.
2. Click **Add**. Choose the **Preview** environment (not Production).
3. Variable name: `PUBLIC_SHOW_DRAFTS`. Value: `true`. Save.

Do **not** add this variable to Production. Without it, drafts are removed from the live build, the sitemap and search.

Nothing else changes: build command `npm run build`, output folder `dist`.

---

## 15. Finding your way around the project

```text
src/content/            all articles (one folder each)
src/data/taxonomy.ts    categories, vehicles, difficulty levels
src/data/calculators.ts calculator IDs
src/data/trails.ts      trail slugs
src/data/rigs.ts        rig keys
content-templates/      copy-and-fill examples for every article type
scripts/remark-callouts.mjs   notices, captions, YouTube lines, #aff links
```

## 16. A future local article tool

It is feasible later, and it fits the no-recurring-cost rule. A small single-file web page (or one script) running on your computer could show a form with the fields from section 3, a category menu, and a drop zone for photos. It would create the folder, write `index.md` with `draft: true`, copy the photos in under clean names, and check the result against the same rules the site uses. No server, database or paid service. It would not change the site, and the file-based system works fine without it. Recommended order: publish 10 to 20 articles by hand first, then build the tool around the steps that feel repetitive.

## Search title and image notes (v56)
- Optional front matter `seoTitle:` sets a shorter Google title (about 50 to 60 characters). Leave it out if the normal title is short enough.
- Meta descriptions: 120 to 160 characters, based on facts in the article.
- Images: resize to about 1600px wide and compress before uploading. Always write alt text. Details in SEO-SETUP.md section 12.

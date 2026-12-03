# Go Wheel with Jon

Preview: `npm install` then `npm run dev`.

Add articles: see CONTENT-PUBLISHING.txt. Each article is a folder under `src/content` with an `index.md` and its photos. Templates are in `content-templates/`.

The Videos page and home page pull from your channel RSS feed at build time.

Deploy: push to GitHub. Cloudflare Pages builds with `npm run build` and publishes `dist`.

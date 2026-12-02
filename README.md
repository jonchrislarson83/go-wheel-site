# Go Wheel with Jon

Preview: `npm install` then `npm run dev`.

Add content: drop a Markdown file in `src/content/posts/`. Set `section` to one of: rig-builds, build-a-rig, wrenching, camping-gear, trails, news, blog. Optional `video` is a YouTube video ID.

The Videos page and home page pull from your channel RSS feed at build time.

Deploy: push to GitHub, connect the repo in Cloudflare Pages. Build command `npm run build`, output directory `dist`. Then set `site` in astro.config.mjs to your real address.

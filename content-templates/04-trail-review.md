# HOW TO USE THIS TEMPLATE
# 1. Copy this file into its folder and name it index.md:  src/content/trail-reviews/<trail-name>/index.md
# 2. Put the photos in the same folder (jpg, png or webp).
# 3. Replace every [BRACKET]. Delete any optional line you do not need.
# 4. The article stays hidden until you change draft to false.
# Lines starting with # are comments. Leave them or delete them.
---
title: "[Trail name review]"
description: "[One or two sentences.]"
date: 2026-01-01
draft: true
trail: rubicon-trail          # must be a slug from src/data/trails.ts
tags: [rock-crawling]
season: summer                # optional: winter, spring, summer or fall
cover: ./cover.webp           # optional. Without it the trail's own photo is used.
coverAlt: "[What the picture shows]"
# videos: ["[YouTube ID or link]"]
# gallery:
#   - image: ./photo-2.webp
#     alt: "[What it shows]"
# specs:
#   - { label: "Trailhead", value: "[Place]" }
---
[Your review: the day, the obstacles, what you would tell someone before going.]

> **Note:** The trail facts box and the "Before you go" checklist appear automatically on the trail page. They come from src/data/trails.ts. This review is shown on that trail's page at /trails/[slug].

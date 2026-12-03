# HOW TO USE THIS TEMPLATE
# 1. Copy this file into its folder and name it index.md:  src/content/comparisons/<comparison-name>/index.md
# 2. Put the photos in the same folder (jpg, png or webp).
# 3. Replace every [BRACKET]. Delete any optional line you do not need.
# 4. The article stays hidden until you change draft to false.
# Lines starting with # are comments. Leave them or delete them.
---
title: "[Product A vs Product B]"
description: "[One or two sentences.]"
date: 2026-01-01
draft: true
tags: [comparison]
cover: ./cover.webp
coverAlt: "[What the picture shows]"
comparison:                   # every row needs one value per column
  columns: ["[Product A]", "[Product B]"]
  rows:
    - { label: "Price", values: ["[$]", "[$]"] }
    - { label: "Weight", values: ["[value]", "[value]"] }
products:
  - { name: "[Product A]", url: "https://[link]" }
  - { name: "[Product B]", url: "https://[link]" }
# calculators: [power]
---
[Why these two, and how you compared them.]

## Verdict

[Your honest conclusion and who each one suits.]

---
title: "TITLE OF THE GUIDE"
date: 2026-12-10
# updated: 2026-12-20
section: wrenching            # wrenching, death-wobble, build-a-rig or blog
summary: "One or two sentences. Shown on cards, in search results and as the Google description."
vehicle: XJ                   # XJ, JLUR, Raptor, Wagoneer or Other (optional)
tags: [steering]              # optional
featured: false               # true puts it first in the homepage article list
draft: true                   # change to false when it is ready to publish
# Photos go in src/assets/photos/articles/<this file name without .md>/ . The first one is the featured photo.
photos:
  - file: featured.jpg
    alt: "What the photo shows"
  - file: step-2.jpg
    alt: "What the photo shows"
    caption: "Optional caption"
videos:
  - id: YOUTUBE_VIDEO_ID
    title: "Optional video title"
specs:
  - label: "Torque spec"
    value: "Your number from the service manual"
calculators: [gear, tire]     # ids from src/data/calculators.ts
related: []                   # for example ["wrenching/other-file-name"]
products:
  - name: "Tool or part name"
    url: "https://example.com/link"
    note: "Why you use it"
---
Write the guide here in plain text. Use ## for section headings.

## Tools you need

## Steps

## What to check afterward

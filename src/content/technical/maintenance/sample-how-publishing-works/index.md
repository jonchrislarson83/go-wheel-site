---
title: "Sample: how an article gets published on this site"
description: "A sample draft that shows the folder layout, photos, callouts, tables and the draft switch. Delete this folder when you no longer need it."
date: 2026-12-03
draft: true
author: Jon Larson
category: maintenance
subcategory: Site workflow
tags: [sample, publishing]
vehicles: [universal]
difficulty: beginner
featured: false
cover: ./cover.webp
coverAlt: "Dark placeholder graphic that says SAMPLE PLACEHOLDER"
coverPos: "50% 50%"
coverCaption: "A placeholder cover. A real article uses a real photo."
gallery:
  - image: ./folder-diagram.png
    alt: "Diagram of the article folder layout inside src/content"
    caption: "The same layout shown as a picture."
sources:
  - title: "Astro documentation: content collections"
    url: "https://docs.astro.build/en/guides/content-collections/"
calculators: [tire]
---
This is a **sample draft**. It exists to show every part of the publishing system working together, and it contains no technical advice. It stays hidden on the live site because it says `draft: true`.

## The folder

Every article is one folder. The Markdown file is always named `index.md`, and the pictures sit right next to it.

![Diagram of the article folder layout inside src/content](./folder-diagram.png)
*Figure 1. Folder layout. Captions are an italic line directly under the picture.*

## Notices

> **Note:** A note box is a quote that starts with a bold word.

> **Warning:** Use a warning box for anything that can hurt someone or break a part.

> **Tip:** Tips are green.

## Steps

1. Copy the article folder into the right place under `src/content`.
2. Open it and check the text and pictures.
3. Preview it.
4. Change `draft: true` to `draft: false`.
5. Commit and push.

## A table

| Setting | What it does |
| --- | --- |
| `draft: true` | Hidden on the live site, search and sitemap |
| `draft: false` | Published |

## Links

Link to other pages with their address, such as the [technical article directory](/technical) or the [tire size calculator](/tools#tire).

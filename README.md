# charmings.uk

The Charmings PMC 99 family site: memories, writing, poetry, Quran reflections, audio and photos.
It is a static site built with [Eleventy](https://www.11ty.dev/). There is no login, no database and no plugins, so there is nothing to hack and nothing to update.

Every push to `main` rebuilds the site and publishes it to GitHub Pages at https://charmings.uk.

## Adding a new piece of writing

1. Create a file in `src/posts/`, e.g. `src/posts/2026-12-eid-memories.html`.
2. Start it with this header, then write the piece as plain HTML paragraphs:

```html
---
{
 "title": "عید کی یادیں",
 "date": "2026-12-20T10:00:00",
 "author": "Faisal Khan",
 "authorSlug": "chitta-chaalbaz",
 "categories": [{ "slug": "pmc-legends", "name": "PMC Legends" }],
 "labels": [],
 "rtl": true,
 "titleRtl": true,
 "excerpt": "First line or two, shown on the cards…",
 "image": "/wp-content/uploads/2026/12/eid.jpg",
 "comments": [],
 "permalink": "/eid-memories/"
}
---
<p>پہلا پیراگراف…</p>
<p>دوسرا پیراگراف…</p>
```

- `rtl: true` for Urdu writing (sets right-to-left and the Nastaliq font). `titleRtl` is the same, for the title only.
- Categories in use: `pmc-legends`, `charming-pearls`, `imaniyat`, `charming-shairi`, `charming-audio`, `quran`, `guftgu`, `travel`, `photography`, `living`, `charming-projects`, `charming-recipies`.
- An existing writer's `authorSlug` can be copied from any of their posts. Their page is at `/author/<authorSlug>/`.

## Adding photos and audio

Put files under `src/wp-content/uploads/<year>/<month>/` and refer to them as `/wp-content/uploads/<year>/<month>/<file>`.
Audio: `<audio controls preload="none" src="/wp-content/uploads/…/song.mp3"></audio>`.
YouTube: `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" allowfullscreen></iframe></div>`.

To add photos to the Gallery page, append entries to `src/_data/gallery.json`.

## Working on it locally

```
npm install
npm run serve   # http://localhost:8080
```

## Where it came from

Migrated from WordPress in December 2026, after the old site was compromised. Post addresses and media addresses (`/wp-content/uploads/…`) were kept the same, so old links still work.

# Fisher Madsen portfolio

Static site hosted on GitHub Pages.

## Change photos

```
photos-originals/
  Sports/     <- photos can sit loose here
    Football/ <- optional: a folder adds a "Football" filter under Sports
  Other/
```

1. In Finder, add, delete, rename or move photos between these folders. A new folder inside Sports or Other adds a filter button.
2. Double-click `Update Photos.command` (or run `python3 scripts/build-photos.py`).
3. Commit and push.

- **Cover photo:** the first by filename. Start a filename with `00_` to make it the cover.
- **Folder order:** an optional number at the start of the folder name.
- **Captions (optional):** `captions.json` in a gallery folder, e.g. `{"IMG_1234": "Caption"}`.
- `photos-originals/` is not uploaded to GitHub, so keep your own backup. `photos/` is generated; don't edit it.

Needs `pip3 install pillow pillow-heif` once.

## Writing and other work

Edit `assets/data/writing.json` or `assets/data/media.json`. `summary` is the line under a story title and `thumb` is its cover image.

## Other settings

Name, nav links and social links are at the top of `assets/site.js`. Styling is in `assets/base.css`, `assets/style.css` and `assets/retro.css` (the retro layer; remove its `<link>` for plain aero). The booking page is parked in `_drafts/book/` (not uploaded).

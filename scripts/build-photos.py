#!/usr/bin/env python3
"""Rebuild the photo galleries from the folders in photos-originals/.

    photos-originals/
        Sports/                <- loose photos here show under "Sports"
            Football/          <- optional: a folder adds a "Football" filter under Sports
        Other/

- Add, move, rename or delete photos and folders, then run this again. The site matches the folders.
- A number at the start of a folder name sets its order. It is not shown on the site.
- The first photo by filename is the gallery cover. Rename one to start with "00_" to make it the cover.
- Optional captions: a captions.json in a gallery folder, {"IMG_1234": "Caption"}.

Web copies are written to photos/ with all metadata (including GPS location) stripped.

Needs:  pip3 install pillow pillow-heif
"""
import io
import json
import re
import shutil
import sys
from pathlib import Path

try:
    from PIL import Image, ImageCms, ImageOps
except ImportError:
    sys.exit("Pillow is required: pip3 install pillow pillow-heif")
try:  # lets iPhone .heic photos work
    import pillow_heif
    pillow_heif.register_heif_opener()
except ImportError:
    pass

ROOT = Path(__file__).resolve().parent.parent
ORIGINALS = ROOT / "photos-originals"
PHOTOS = ROOT / "photos"
OUT = ROOT / "assets" / "data" / "photos.json"
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".tif", ".tiff"}
FULL, THUMB = 2000, 800


def clean_title(name):
    return re.sub(r"^\d+[ ._-]+", "", name).strip()


def slug(name):
    return re.sub(r"[^A-Za-z0-9]+", "-", name).strip("-")


def images_in(folder):
    return sorted((p for p in folder.iterdir() if p.suffix.lower() in EXTS and not p.name.startswith(".")),
                  key=lambda p: p.name.lower())


def resize(src, dest, size):
    # Skip photos already built from this exact original
    if dest.exists() and dest.stat().st_mtime >= max(src.stat().st_mtime, src.stat().st_ctime):
        return
    dest.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        icc = im.info.get("icc_profile")
        im = ImageOps.exif_transpose(im)
        if icc:  # keep colors right for AdobeRGB / ProPhoto exports
            im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)),
                                           ImageCms.createProfile("sRGB"), outputMode="RGB")
        im = im.convert("RGB")
        im.thumbnail((size, size), Image.LANCZOS)
        im.info.clear()
        im.save(dest, "JPEG", quality=84, optimize=True, progressive=True)


def find_galleries():
    found = []
    for section in sorted((p for p in ORIGINALS.iterdir() if p.is_dir()), key=lambda p: p.name != "Sports"):
        for folder in sorted((p for p in section.iterdir() if p.is_dir()), key=lambda p: p.name.lower()):
            if images_in(folder):
                found.append((clean_title(section.name), folder))
        if images_in(section):  # photos not (yet) divided into folders
            found.append((clean_title(section.name), section))
    return found


def rescue_strays():
    """Move photos that were dropped into photos/ (the generated folder) into photos-originals/."""
    if not OUT.exists() or not PHOTOS.is_dir():
        return
    built = {p[k] for g in json.loads(OUT.read_text())["galleries"] for p in g["photos"] for k in ("src", "thumb")}
    for img in sorted(PHOTOS.rglob("*")):
        if not img.is_file() or img.suffix.lower() not in EXTS or img.relative_to(ROOT).as_posix() in built:
            continue
        section = "Sports" if img.relative_to(PHOTOS).parts[0].startswith("sports") else "Other"
        dest = ORIGINALS / section / img.name
        if dest.exists():
            print(f"  ! {img.relative_to(ROOT)} was left alone: {dest.relative_to(ROOT)} already exists")
            sys.exit("Rename or remove that file, then run this again. Nothing else changed.")
        dest.parent.mkdir(parents=True, exist_ok=True)
        img.rename(dest)
        print(f"  Moved {img.name} from photos/ to {dest.parent.relative_to(ROOT)}/ (add new photos there)")


def main():
    rescue_strays()
    if not ORIGINALS.is_dir() or not find_galleries():
        sys.exit("No photos found. Expected photos-originals/<Sports or Other>/<Gallery>/. Nothing changed.")
    galleries, keep = [], set()
    for section, folder in find_galleries():
        title = clean_title(folder.name)
        gslug = slug(section if folder.parent == ORIGINALS else f"{section} {title}").lower()
        out = PHOTOS / gslug
        captions_file = folder / "captions.json"
        captions = json.loads(captions_file.read_text()) if captions_file.exists() else {}
        captions = {Path(k).stem: v for k, v in captions.items()}
        photos = []
        for img in images_in(folder):
            name = slug(img.stem) + ".jpg"
            full, thumb = out / name, out / "thumbs" / name
            resize(img, full, FULL)
            resize(img, thumb, THUMB)
            keep.update({full, thumb})
            with Image.open(thumb) as im:
                w, h = im.size
            photos.append({
                "src": f"photos/{gslug}/{name}",
                "thumb": f"photos/{gslug}/thumbs/{name}",
                "caption": captions.get(img.stem, ""),
                "alt": captions.get(img.stem, ""),
                "w": w,
                "h": h,
            })
        galleries.append({"slug": gslug, "title": title, "section": section, "blurb": "", "photos": photos})
        print(f"  {section} / {title}: {len(photos)} photos")

    # Remove web copies whose original was moved or deleted (photos/ is entirely generated)
    for old in PHOTOS.rglob("*.jpg"):
        if old not in keep:
            old.unlink()
    for d in sorted((p for p in PHOTOS.rglob("*") if p.is_dir()), key=lambda p: -len(p.parts)):
        if not any(d.iterdir()):
            shutil.rmtree(d)

    OUT.write_text(json.dumps({"galleries": galleries}, indent=2) + "\n")
    print(f"Done: {len(galleries)} galleries, {sum(len(g['photos']) for g in galleries)} photos")


if __name__ == "__main__":
    main()

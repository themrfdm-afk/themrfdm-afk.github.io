#!/bin/sh
# Double-click in Finder after changing anything in photos-originals/
cd "$(dirname "$0")" && python3 scripts/build-photos.py

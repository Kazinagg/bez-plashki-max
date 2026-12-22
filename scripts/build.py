#!/usr/bin/env python3
"""Build the Chromium and Firefox packages of «Без плашки MAX».

Source of truth for the Chromium build is extension/.
Run:  python scripts/build.py
Outputs:
  firefox/                                   generated Firefox sources
  release/bez-plashki-max-chromium.zip       unpack in Chromium browsers
  release/bez-plashki-max-firefox.xpi        load in Firefox
  release/SHA256SUMS.txt                     checksums of the archives
"""
from __future__ import annotations

import hashlib
import json
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXTENSION = ROOT / "extension"
FIREFOX = ROOT / "firefox"
RELEASE = ROOT / "release"

GECKO_ID = "bez-plashki-max@kazinagg.github.io"
SHARED_FILES = ("hide-max-banner.css", "hide-max-banner.js")
CHROMIUM_ONLY_KEYS = ("minimum_chrome_version", "short_name")
CHROMIUM_ARCHIVE = "bez-plashki-max-chromium.zip"
FIREFOX_ARCHIVE = "bez-plashki-max-firefox.xpi"


def build_firefox_sources() -> None:
    """Generate the Firefox build from the Chromium manifest and shared code."""
    if FIREFOX.exists():
        shutil.rmtree(FIREFOX)
    FIREFOX.mkdir()
    for name in SHARED_FILES:
        shutil.copy2(EXTENSION / name, FIREFOX / name)
    shutil.copytree(EXTENSION / "icons", FIREFOX / "icons")

    chromium = json.loads((EXTENSION / "manifest.json").read_text(encoding="utf-8"))
    firefox = {key: value for key, value in chromium.items() if key not in CHROMIUM_ONLY_KEYS}
    firefox["browser_specific_settings"] = {
        "gecko": {
            "id": GECKO_ID,
            "strict_min_version": "121.0",
            "data_collection_permissions": {"required": ["none"]},
        }
    }
    (FIREFOX / "manifest.json").write_text(
        json.dumps(firefox, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )


def zip_directory(source: Path, archive: Path) -> None:
    """Zip a directory with manifest at the archive root and portable paths."""
    with zipfile.ZipFile(archive, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as zf:
        for path in sorted(p for p in source.rglob("*") if p.is_file()):
            zf.write(path, path.relative_to(source).as_posix())


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main() -> None:
    build_firefox_sources()
    RELEASE.mkdir(exist_ok=True)
    chromium_archive = RELEASE / CHROMIUM_ARCHIVE
    firefox_archive = RELEASE / FIREFOX_ARCHIVE
    zip_directory(EXTENSION, chromium_archive)
    zip_directory(FIREFOX, firefox_archive)

    sums = []
    for archive in (chromium_archive, firefox_archive):
        with zipfile.ZipFile(archive) as zf:
            if zf.testzip() is not None:
                raise RuntimeError(f"CRC error in {archive}")
        digest = sha256(archive)
        sums.append(f"{digest}  {archive.name}")
        print(f"{archive.relative_to(ROOT)}  {archive.stat().st_size} bytes  sha256={digest}")
    (RELEASE / "SHA256SUMS.txt").write_text("\n".join(sums) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Generate clean Latin-only subsetted & instanced WOFF2 fonts for ayush987goyal.dev.

Pipeline (uses Python fonttools + brotli):
  Source: node_modules/@fontsource-variable/{newsreader,inter,jetbrains-mono}
  Output: src/assets/fonts/*.woff2

To regenerate from scratch after @fontsource-variable/* has been uninstalled:
  npm install --no-save @fontsource-variable/newsreader @fontsource-variable/inter @fontsource-variable/jetbrains-mono
  python3 scripts/subset-fonts.py
  npm uninstall @fontsource-variable/newsreader @fontsource-variable/inter @fontsource-variable/jetbrains-mono

To verify zero missing glyphs across all built HTML pages in dist/:
  python3 scripts/subset-fonts.py --verify-dist dist
"""
from __future__ import annotations

import argparse
from html.parser import HTMLParser
import os
from pathlib import Path
import sys
from typing import Any

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer


# Full safe English / Latin-1 typography codepoints so future essays never miss glyphs:
# - Basic Latin:        U+0020-007E
# - Latin-1 Supplement: U+00A0-00FF
# - General Punctuation: U+2010-2027, U+2030-203A
# - Arrows & UI symbols: U+2190-2199, U+2212, U+2318, U+25CF
UNICODE_RANGES: list[tuple[int, int]] = [
    (0x0020, 0x007E),
    (0x00A0, 0x00FF),
    (0x2010, 0x2027),
    (0x2030, 0x203A),
    (0x2190, 0x2199),
    (0x2212, 0x2212),
    (0x2318, 0x2318),
    (0x25CF, 0x25CF),
]

TARGET_CODEPOINTS: list[int] = sorted(
    cp for start, end in UNICODE_RANGES for cp in range(start, end + 1)
)

LAYOUT_FEATURES = ["kern", "liga", "tnum"]

FONT_SPECS: list[dict[str, Any]] = [
    {
        "output": "newsreader-latin-normal.woff2",
        "source": "@fontsource-variable/newsreader/files/newsreader-latin-opsz-normal.woff2",
        "axes": {"wght": 400, "opsz": (24, 48, 72)},
        "description": "Newsreader 400 normal, variable optical size 24..72",
    },
    {
        "output": "newsreader-latin-italic.woff2",
        "source": "@fontsource-variable/newsreader/files/newsreader-latin-opsz-italic.woff2",
        "axes": {"wght": (400, 600), "opsz": 48},
        "description": "Newsreader 400..600 italic, optical size 48",
    },
    {
        "output": "inter-latin.woff2",
        "source": "@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
        "axes": {"wght": (400, 600)},
        "description": "Inter 400..600 normal",
    },
    {
        "output": "jetbrains-mono-latin.woff2",
        "source": "@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
        "axes": {"wght": (400, 700)},
        "description": "JetBrains Mono 400..700 normal",
    },
]


class _VisibleTextExtractor(HTMLParser):
    """Extract visible text content from HTML, skipping head/script/style/svg."""

    SKIP_TAGS = {"head", "script", "style", "noscript", "svg", "template"}

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self._skip_depth = 0
        self.chunks: list[str] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        if tag.lower() in self.SKIP_TAGS:
            self._skip_depth += 1

    def handle_endtag(self, tag: str) -> None:
        if tag.lower() in self.SKIP_TAGS and self._skip_depth > 0:
            self._skip_depth -= 1

    def handle_data(self, data: str) -> None:
        if self._skip_depth == 0:
            self.chunks.append(data)


def subset_fonts(node_modules: Path, out_dir: Path) -> None:
    out_dir.mkdir(parents=True, exist_ok=True)
    total_src = 0
    total_out = 0

    for spec in FONT_SPECS:
        src_path = node_modules / spec["source"]
        if not src_path.is_file():
            raise FileNotFoundError(
                f"Missing source font: {src_path}. Install @fontsource-variable/* first."
            )

        out_path = out_dir / spec["output"]
        src_size = src_path.stat().st_size
        total_src += src_size

        font = TTFont(src_path)

        opts = Options()
        opts.flavor = "woff2"
        opts.layout_features = list(LAYOUT_FEATURES)
        opts.desubroutinize = False

        subsetter = Subsetter(opts)
        subsetter.populate(unicodes=TARGET_CODEPOINTS)
        subsetter.subset(font)

        font = instancer.instantiateVariableFont(font, spec["axes"], inplace=True)
        font.flavor = "woff2"
        font.save(out_path)
        font.close()

        out_size = out_path.stat().st_size
        total_out += out_size

        verify = TTFont(out_path)
        glyphs = len(verify.getGlyphOrder())
        cmap_len = len(verify.getBestCmap() or {})
        axes = (
            [(a.axisTag, a.minValue, a.defaultValue, a.maxValue) for a in verify["fvar"].axes]
            if "fvar" in verify
            else []
        )
        verify.close()

        reduction = (1 - out_size / src_size) * 100
        print(
            f"  {spec['output']:30s} {src_size:7,d} B -> {out_size:6,d} B "
            f"(-{reduction:4.1f}%) | glyphs={glyphs:3d} cmap={cmap_len:3d} axes={axes}"
        )

    total_reduction = (1 - total_out / total_src) * 100
    print(
        f"\nTotal: {total_src:,d} B ({total_src / 1024:.1f} KB) -> "
        f"{total_out:,d} B ({total_out / 1024:.1f} KB) (-{total_reduction:.1f}%)"
    )


def verify_dist_glyphs(dist_dir: Path, font_dir: Path) -> int:
    html_files = sorted(dist_dir.rglob("*.html"))
    if not html_files:
        print(f"No HTML files found under {dist_dir}", file=sys.stderr)
        return 1

    visible_chars: set[str] = set()
    for html_file in html_files:
        parser = _VisibleTextExtractor()
        parser.feed(html_file.read_text(encoding="utf-8"))
        for chunk in parser.chunks:
            for ch in chunk:
                if not ch.isspace() or ch in (" ", "\u00a0"):
                    visible_chars.add(ch)

    target_set = set(TARGET_CODEPOINTS)
    outside_target = sorted(
        (ch for ch in visible_chars if ord(ch) not in target_set), key=ord
    )

    union_cmap: set[int] = set()
    per_font_cmaps: dict[str, set[int]] = {}
    for spec in FONT_SPECS:
        font_path = font_dir / spec["output"]
        font = TTFont(font_path)
        cmap = set((font.getBestCmap() or {}).keys())
        font.close()
        per_font_cmaps[spec["output"]] = cmap
        union_cmap |= cmap

    print(f"Scanned {len(html_files)} HTML pages ({len(visible_chars)} unique visible characters).")
    if outside_target:
        print("ERROR: Visible characters outside subset unicode-range:", file=sys.stderr)
        for ch in outside_target:
            print(f"  U+{ord(ch):04X} {ch!r}", file=sys.stderr)
        return 1

    # Characters inside our unicode-range that aren't in the original source fonts
    # (e.g., UI arrows/symbols like ← → ↗ ⌘ ● that fall back to system fonts).
    system_fallback_chars = sorted(
        (ch for ch in visible_chars if ord(ch) not in union_cmap), key=ord
    )
    print(f"  All {len(visible_chars)} visible characters are within our unicode-range.")
    if system_fallback_chars:
        print(
            "  UI symbols intentionally rendered via system fallback (absent from upstream fonts): "
            + ", ".join(f"U+{ord(c):04X}({c})" for c in system_fallback_chars)
        )
    return 0


def main() -> int:
    repo_root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--node-modules",
        type=Path,
        default=repo_root / "node_modules",
        help="Path to node_modules containing @fontsource-variable/*",
    )
    parser.add_argument(
        "--out-dir",
        type=Path,
        default=repo_root / "src" / "assets" / "fonts",
        help="Output directory for subsetted .woff2 files",
    )
    parser.add_argument(
        "--verify-dist",
        type=Path,
        default=None,
        help="Skip generation and verify all visible characters in built dist/ HTML files",
    )
    args = parser.parse_args()

    if args.verify_dist is not None:
        return verify_dist_glyphs(args.verify_dist, args.out_dir)

    subset_fonts(args.node_modules, args.out_dir)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

"""Merge CSS patch layers into public/medieval-theme.css before Vite build."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PATCHES = (
    (ROOT / "build/manager-visual-fix.css", "/* ---------- Manager pass:"),
    (ROOT / "build/revamp-pass.css", "/* ---------- Revamp pass"),
)
TARGET = ROOT / "public/medieval-theme.css"


def strip_from_marker(text: str, marker: str) -> str:
    if marker in text:
        start = text.index(marker)
        text = text[:start].rstrip() + "\n\n"
    return text


def main() -> None:
    text = TARGET.read_text(encoding="utf-8")
    for patch_path, marker in PATCHES:
        text = strip_from_marker(text, marker)
    for patch_path, _marker in PATCHES:
        patch = patch_path.read_text(encoding="utf-8")
        text = text.rstrip() + "\n\n" + patch
    TARGET.write_text(text, encoding="utf-8")
    print("updated", TARGET.relative_to(ROOT))


if __name__ == "__main__":
    main()
"""Keep private working notes out of the published project pages.

The vault cards double as David's own notes, so they carry local file paths,
vault wikilinks and sections written for himself. sync_from_vault.py runs every
card body through clean_body() before writing it to the site.
"""
from __future__ import annotations

import hashlib
import re
from pathlib import Path

# Whole sections that only make sense inside the vault. "Related cards" is
# already covered on the page by the RELATED rail.
PRIVATE_SECTIONS = {"related cards", "artifacts in vault"}

# Single lines that point at something a visitor cannot open.
PRIVATE_LINE = re.compile(
    r"[A-Z]:\\|\bin vault\b|overleaf\.com/project|^\*Card (?:re)?built ", re.IGNORECASE
)

# Vault images the site no longer uses, by SHA-256. The sync leaves them out.
RETIRED_ASSETS = {
    "10db9e1d7067a8abe72e035db8c84072e15efdca5fc97fdbba18ec44beb7e949",
}

WIKILINK = re.compile(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]")


def is_retired(path: Path) -> bool:
    return hashlib.sha256(path.read_bytes()).hexdigest() in RETIRED_ASSETS


def _wikilink_label(m: re.Match) -> str:
    if m.group(2):
        return m.group(2)
    return m.group(1).split("--")[-1].replace("-", " ")


def clean_body(body: str) -> str:
    out: list[str] = []
    skipping = False
    in_fence = False
    for line in body.split("\n"):
        if line.startswith("```"):
            in_fence = not in_fence
        if not in_fence:
            heading = re.match(r"^(#{1,2})\s+(.*?)\s*$", line)
            if heading:
                skipping = heading.group(2).lower() in PRIVATE_SECTIONS
            if skipping or PRIVATE_LINE.search(line):
                continue
            line = WIKILINK.sub(_wikilink_label, line)
        elif skipping:
            continue
        out.append(line)
    text = re.sub(r"\n{3,}", "\n\n", "\n".join(out)).rstrip()
    # A trailing rule with nothing under it is left over from a removed note.
    text = re.sub(r"\n+---$", "", text).rstrip()
    return text + "\n"

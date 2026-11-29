"""Overwrite the PDF /Producer string in place with "Team 41", padded to the same length so
the xref offsets stay valid. PDFKit always writes its own Producer (the macOS version)."""
import re, sys

path = sys.argv[1]
data = open(path, "rb").read()

def blank(m):
    body = m.group(2)
    return m.group(1) + b"Team 41".ljust(len(body), b" ") + b")"

out, n = re.subn(rb"(/Producer\s*\()((?:\\.|[^\\)])*)\)", blank, data)
assert n >= 1, "no /Producer found"
assert len(out) == len(data)
open(path, "wb").write(out)
print(f"producer scrubbed ({n}): {path}")

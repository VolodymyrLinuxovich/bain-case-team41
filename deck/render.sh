#!/bin/zsh
# Export the deck to PDF and PNG slide images through Keynote (Keynote must be running).
set -e
IN="${1:-$PWD/out/Team 41 - Luma.pptx}"
PDF="${IN:r}.pdf"
rm -rf out/png && mkdir -p out/png
osascript <<OSA
tell application "Keynote"
  set d to open POSIX file "$IN"
  delay 2
  export d to POSIX file "$PDF" as PDF with properties {PDF image quality:Best}
  export d to POSIX file "$PWD/out/png" as slide images with properties {image format:PNG, export style:IndividualSlides}
  close d saving no
end tell
OSA
swift "${0:A:h}/scrub-pdf.swift" "$PDF"
python3 -I "${0:A:h}/scrub-producer.py" "$PDF"
ls out/png

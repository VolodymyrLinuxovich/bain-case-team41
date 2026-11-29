// Anonymous submission: replace the PDF's metadata (Keynote writes the macOS version and
// locale into Producer) with "Team 41". Usage: swift deck/scrub-pdf.swift "out/Team 41 - Luma.pdf"
import Foundation
import PDFKit

let path = CommandLine.arguments[1]
let url = URL(fileURLWithPath: path)
guard let doc = PDFDocument(url: url) else { fatalError("cannot open \(path)") }
doc.documentAttributes = [
    PDFDocumentAttribute.titleAttribute: "Team 41 - Luma",
    PDFDocumentAttribute.authorAttribute: "Team 41",
    PDFDocumentAttribute.creatorAttribute: "Team 41",
    PDFDocumentAttribute.producerAttribute: "Team 41",
]
guard doc.write(to: url) else { fatalError("cannot write \(path)") }
print("scrubbed metadata: \(path)")

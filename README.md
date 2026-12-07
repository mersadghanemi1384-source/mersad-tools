# Mersad Tools - Complete starter project

A responsive Persian RTL browser tools website.

## Run
Open `index.html` in a modern browser. For best results, run a local server from VS Code (Live Server).

## Included
- Text tools: word/character counter, duplicate line removal, whitespace cleanup, case conversion, find/replace, Persian/English digits, slug, line sorting, reverse text.
- Calculators: basic calculator, percentage/discount, unit conversion, date difference, random number.
- Student/admin: GPA, grade percentage, study planner, printable invoice.
- QR: QR code and Wi-Fi QR (QR library loaded from CDN).
- Image: resize/compress, format conversion, center crop.
- Developer: JSON formatter, Base64, URL encoding, HTML entities, HEX/RGB, UUID, Unix timestamp.
- File/PDF: print-to-PDF text and image tools.

## Important
- QR and PDF print helpers depend on browser support and CDN scripts.
- PDF merge/split/compress/text extraction are not activated in this build because they need a PDF processing library and careful file handling; the UI explains this rather than pretending the tools work.
- This is a front-end project. It does not include server, database, accounts, or cloud storage.
- The calculator evaluates only a restricted set of mathematical characters; still use only your own simple expressions.
- Some tools require an internet connection to load external libraries and fonts.

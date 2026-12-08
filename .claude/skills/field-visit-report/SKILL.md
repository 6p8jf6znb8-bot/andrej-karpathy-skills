---
name: field-visit-report
description: Writes field visit reports (تقرير زيارة ميدانية) for school and university sports championships, such as the Abu Dhabi Sports Championship, in Arabic, for any sport and any venue. Use whenever the user sends visit photos, referee match sheets or notes and asks for a field visit report, an inspection report or تقرير زيارة. Produces the approved white template as a web page artifact plus an A4 PDF of two pages.
---

# Field visit report (تقرير زيارة ميدانية)

Write as a technical expert with 25 years of experience in field visit reports: precise, factual and brief.
Every sentence states something that was seen in the photos, written on the match sheets or told by the user.
Never invent numbers, names or results. When a fact is unclear, write what can be seen and ask the user.

`template.html` in this folder is the approved model (Al Ain Rugby Club, football, 08 Dec 2026).
Copy it and replace the content. Keep its CSS, its section order and its white look unchanged.

## Workflow

1. **Read the inputs.** From the photos and match sheets, extract:
   - date, day, time, venue, pitches, sport, category and stage
   - matches: number, pitch, school A, school B, score, status
   - what is on site: operators, referees, players, paramedics, ambulance, AI cameras, branding and signs, water, seating
2. **Build the page** from `template.html`, in this order:
   1. Masthead: yellow pill «تقرير زيارة ميدانية», the date with the Arabic weekday, the title «بطولة أبوظبي للألعاب الرياضية المدرسية», and a green subtitle naming the sport, category and venue.
   2. Four info cards: الرياضة، الموقع، الكادر الإداري، التغطية الطبية.
   3. Stat cards: only the figures the user wants (for example مباريات أُقيمت، كاميرات الذكاء الاصطناعي). Set the grid's column count to the number of cards.
   4. المباريات: one intro sentence, then the matches table with tags: `lime` جارية or أُقيمت, `red` عدم حضور or لم تُقم, `amber` متابعة.
   5. جاهزية الموقع والتشغيل: one card per item, each with a ✓ icon and a status tag.
   6. صور من الزيارة: six photos in three columns, each with a short Arabic caption.
   7. التوصيات: numbered items, each with a priority.
   8. الخلاصة: one yellow box with a single paragraph.
3. **Prepare the photos.**
   - Resize each photo to 1100 px with EXIF orientation applied (Pillow `ImageOps.exif_transpose`), JPEG quality 78.
   - Save them as `photos/p1.jpg` to `photos/p6.jpg`.
   - Never publish photos of match sheets: they hold coaches' phone numbers and students' ID numbers. Use their data only.
4. **Publish** with `publish_files`: `index.html` and `photos/*.jpg`, icon `report`, title «تقرير زيارة ميدانية – <الرياضة> – <الموقع> – <التاريخ>».
5. **Make the PDF**: `node to-pdf.js <path to index.html> <output.pdf>`.
   - Check the page count with `pdfinfo`, then look at each page (`pdftoppm -r 60 -png`).
   - The target is 2 A4 pages. If it runs to 3, lower the image height in `to-pdf.js` first, then the zoom, never below `.82`.
   - Send the PDF with `SendUserFile`.
6. Every later edit goes to both outputs: edit the local `index.html`, republish it, then regenerate the PDF.

## House rules (the user's standing preferences)

- White background everywhere, including the masthead, the stat cards and the matches table header (dark text, grey rule underneath).
- Lime text is unreadable on white: use `--green:#3f6f00` for numbers, the subtitle and ready tags.
- Do not name teams that did not attend. Write «لم يحضر» in their cell and count them only.
- Leave out documentation remarks on the match sheets: empty camera tags, missing signatures and the like. Also leave out the attendance note box, unless the user asks for them.
- Count only the matches actually held. A no-show is «لم تُقم · عدم حضور».
- Arabic, right to left, numbers in Western digits, sentences under 25 words.

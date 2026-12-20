# NextStep Learning — Features + DIRECT PDF links

Researched 2026-12-20. Rule from Md: only links that open the PDF directly
(URL ending `.pdf`), no website/landing pages in the app content list.

## Verified direct-PDF pattern (NCERT official)
NCERT book page `https://ncert.nic.in/textbook.php?<code>=0-<N>` (found via search for
Classes 6-12, e.g. jemh1 Class 10 Maths, leph1/lech1/lebo1 Class 12) maps to chapter PDFs:
`https://ncert.nic.in/textbook/pdf/<code><chapter:02d>.pdf`
Examples already verified in this project: lech101.pdf (Class 12 Chemistry Ch1 Solutions),
jemh101.pdf pattern for Class 10 Maths Ch1. Chapter `00` = front matter/contents where present.
Below every chapter 01..N is expanded as a direct .pdf URL. Spot-check before bulk insert:
NCERT occasionally renumbers after rationalisation, and new Class 6-9 NCF books may use
different chapter counts. Do NOT insert hub/landing URLs.

## Features to add (priority order)
1. **In-app PDF viewer** (pdf.js / iframe with direct .pdf) + download button, last-page resume, zoom — core ask.
2. **Chapter accordion already live -> add progress tick per chapter** + % bar per subject (progress table exists).
3. **Search + filters** across 223+ resources by subject/type/chapter; recently opened.
4. **Offline cache** via service worker for opened PDFs (PWA already installable).
5. **Daily Practice streak + weekly MCQ** with score history, leaderboard per class (privacy: first name only).
6. **Doubt button** WhatsApp deep-link with class/subject/chapter prefilled; photo doubt later.
7. **Teacher upload to Supabase Storage** (own notes/tests PDFs) with same direct-link model; bulk CSV/SQL import.
8. **Fee dashboard** for teacher (Adil/Samar/Asif style) + student fee-due banner; no amounts shown to other students.
9. **Attendance + timetable + exam countdown / study planner**.
10. **Bookmarks, highlights/notes per chapter, Hindi/English toggle for book language**.
11. **Parent view** read-only progress link.
12. **Push notifications** (PWA) for new content/weekly test/fee reminder; fallback banner (already).
13. **Link health checker** weekly: HEAD each .pdf, flag 404 to teacher — prevents dead links Md complained about.
14. **Additional content to add as direct PDFs only**: NCERT Exemplar chapter PDFs, CBSE sample papers + marking schemes (cbseacademic.nic.in SQP/MS PDFs, Classes 10/12), previous-year board papers, formula sheets / revision notes PDFs made by Md (own PDFs uploaded), RD Sharma/RS Aggarwal/SL Arora *solutions* only where legally free — do not link pirated paid-book PDFs.

## Direct NCERT chapter PDFs by class > subject > book


### Class 6

#### English — Poorvi (fepr1, 5 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/fepr101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/fepr102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/fepr103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/fepr104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/fepr105.pdf

#### Mathematics — Ganita Prakash (fegp1, 10 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/fegp101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/fegp102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/fegp103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/fegp104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/fegp105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/fegp106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/fegp107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/fegp108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/fegp109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/fegp110.pdf

#### Science — Curiosity (fecu1, 12 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/fecu101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/fecu102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/fecu103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/fecu104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/fecu105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/fecu106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/fecu107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/fecu108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/fecu109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/fecu110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/fecu111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/fecu112.pdf

#### Social Science — Exploring Society: India and Beyond (fees1, 14 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/fees101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/fees102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/fees103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/fees104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/fees105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/fees106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/fees107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/fees108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/fees109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/fees110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/fees111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/fees112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/fees113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/fees114.pdf

#### Hindi — Malhar (fhml1, 13 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/fhml101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/fhml102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/fhml103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/fhml104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/fhml105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/fhml106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/fhml107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/fhml108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/fhml109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/fhml110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/fhml111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/fhml112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/fhml113.pdf

#### Sanskrit — Deepakam (fsde1, 15 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/fsde101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/fsde102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/fsde103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/fsde104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/fsde105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/fsde106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/fsde107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/fsde108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/fsde109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/fsde110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/fsde111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/fsde112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/fsde113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/fsde114.pdf
- Ch 15: https://ncert.nic.in/textbook/pdf/fsde115.pdf

#### Vocational Education — Kaushal Bodh (fekb1, 6 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/fekb101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/fekb102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/fekb103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/fekb104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/fekb105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/fekb106.pdf

### Class 7

#### English — Poorvi (gepr1, 5 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/gepr101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/gepr102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/gepr103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/gepr104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/gepr105.pdf

#### Mathematics — Ganita Prakash Part 1 (gegp1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/gegp101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/gegp102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/gegp103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/gegp104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/gegp105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/gegp106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/gegp107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/gegp108.pdf

#### Mathematics — Ganita Prakash Part 2 (gegp2, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/gegp201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/gegp202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/gegp203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/gegp204.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/gegp205.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/gegp206.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/gegp207.pdf

#### Science — Curiosity (gecu1, 12 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/gecu101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/gecu102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/gecu103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/gecu104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/gecu105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/gecu106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/gecu107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/gecu108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/gecu109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/gecu110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/gecu111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/gecu112.pdf

#### Social Science — Exploring Society: India and Beyond (gees1, 12 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/gees101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/gees102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/gees103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/gees104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/gees105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/gees106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/gees107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/gees108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/gees109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/gees110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/gees111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/gees112.pdf

#### Hindi — Malhar (ghml1, 10 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/ghml101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/ghml102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/ghml103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/ghml104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/ghml105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/ghml106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/ghml107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/ghml108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/ghml109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/ghml110.pdf

### Class 8

#### English — Poorvi (hepr1, 5 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/hepr101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/hepr102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/hepr103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/hepr104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/hepr105.pdf

#### Mathematics — Ganita Prakash Part 1 (hegp1, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/hegp101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/hegp102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/hegp103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/hegp104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/hegp105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/hegp106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/hegp107.pdf

#### Mathematics — Ganita Prakash Part 2 (hegp2, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/hegp201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/hegp202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/hegp203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/hegp204.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/hegp205.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/hegp206.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/hegp207.pdf

#### Science — Curiosity (hecu1, 13 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/hecu101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/hecu102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/hecu103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/hecu104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/hecu105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/hecu106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/hecu107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/hecu108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/hecu109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/hecu110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/hecu111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/hecu112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/hecu113.pdf

#### Social Science — Exploring Society: India and Beyond Part 1 (hees1, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/hees101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/hees102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/hees103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/hees104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/hees105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/hees106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/hees107.pdf

#### Hindi — Malhar (hhml1, 10 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/hhml101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/hhml102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/hhml103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/hhml104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/hhml105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/hhml106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/hhml107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/hhml108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/hhml109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/hhml110.pdf

#### Sanskrit — Deepakam (hsde1, 16 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/hsde101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/hsde102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/hsde103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/hsde104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/hsde105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/hsde106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/hsde107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/hsde108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/hsde109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/hsde110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/hsde111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/hsde112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/hsde113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/hsde114.pdf
- Ch 15: https://ncert.nic.in/textbook/pdf/hsde115.pdf
- Ch 16: https://ncert.nic.in/textbook/pdf/hsde116.pdf

#### Vocational Education — Kaushal Bodh (hekb1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/hekb101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/hekb102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/hekb103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/hekb104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/hekb105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/hekb106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/hekb107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/hekb108.pdf

### Class 9

#### English — Kaveri (iebe1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/iebe101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/iebe102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/iebe103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/iebe104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/iebe105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/iebe106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/iebe107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/iebe108.pdf

#### Mathematics — Ganita Manjari (iemh1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/iemh101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/iemh102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/iemh103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/iemh104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/iemh105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/iemh106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/iemh107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/iemh108.pdf

### Class 10

#### English — First Flight (jeff1, 9 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jeff101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jeff102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jeff103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jeff104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jeff105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/jeff106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/jeff107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/jeff108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/jeff109.pdf

#### English — Footprints Without Feet (jefp1, 10 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jefp101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jefp102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jefp103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jefp104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jefp105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/jefp106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/jefp107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/jefp108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/jefp109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/jefp110.pdf

#### English — Words and Expressions 2 (jewe2, 11 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jewe201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jewe202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jewe203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jewe204.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jewe205.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/jewe206.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/jewe207.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/jewe208.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/jewe209.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/jewe210.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/jewe211.pdf

#### Mathematics — Mathematics (jemh1, 14 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jemh101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jemh102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jemh103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jemh104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jemh105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/jemh106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/jemh107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/jemh108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/jemh109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/jemh110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/jemh111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/jemh112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/jemh113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/jemh114.pdf

#### Science — Science (jesc1, 13 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jesc101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jesc102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jesc103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jesc104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jesc105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/jesc106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/jesc107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/jesc108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/jesc109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/jesc110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/jesc111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/jesc112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/jesc113.pdf

#### Social Science (History) — India and the Contemporary World-II (jess3, 5 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jess301.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jess302.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jess303.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jess304.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jess305.pdf

#### Social Science (Geography) — Contemporary India-II (jess1, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jess101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jess102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jess103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jess104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jess105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/jess106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/jess107.pdf

#### Social Science (Political Science) — Democratic Politics-II (jess4, 5 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jess401.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jess402.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jess403.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jess404.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jess405.pdf

#### Social Science (Economics) — Understanding Economic Development (jess2, 5 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jess201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jess202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jess203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jess204.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jess205.pdf

#### Hindi — Kshitij-2 (jhks1, 12 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jhks101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jhks102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jhks103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jhks104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jhks105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/jhks106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/jhks107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/jhks108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/jhks109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/jhks110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/jhks111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/jhks112.pdf

#### Hindi — Sparsh Bhag-2 (jhsp1, 13 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jhsp101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jhsp102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jhsp103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jhsp104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jhsp105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/jhsp106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/jhsp107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/jhsp108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/jhsp109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/jhsp110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/jhsp111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/jhsp112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/jhsp113.pdf

#### Hindi — Sanchayan Bhag-2 (jhsy1, 3 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jhsy101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jhsy102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jhsy103.pdf

#### Sanskrit — Shemushi (jhsk1, 12 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/jhsk101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/jhsk102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/jhsk103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/jhsk104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/jhsk105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/jhsk106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/jhsk107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/jhsk108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/jhsk109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/jhsk110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/jhsk111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/jhsk112.pdf

### Class 11

#### English — Hornbill (kehb1, 14 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kehb101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kehb102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kehb103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kehb104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kehb105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kehb106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/kehb107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/kehb108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/kehb109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/kehb110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/kehb111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/kehb112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/kehb113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/kehb114.pdf

#### English — Snapshots (kesp1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kesp101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kesp102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kesp103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kesp104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kesp105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kesp106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/kesp107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/kesp108.pdf

#### Hindi (Core) — Aroh (khar1, 20 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/khar101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/khar102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/khar103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/khar104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/khar105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/khar106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/khar107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/khar108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/khar109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/khar110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/khar111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/khar112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/khar113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/khar114.pdf
- Ch 15: https://ncert.nic.in/textbook/pdf/khar115.pdf
- Ch 16: https://ncert.nic.in/textbook/pdf/khar116.pdf
- Ch 17: https://ncert.nic.in/textbook/pdf/khar117.pdf
- Ch 18: https://ncert.nic.in/textbook/pdf/khar118.pdf
- Ch 19: https://ncert.nic.in/textbook/pdf/khar119.pdf
- Ch 20: https://ncert.nic.in/textbook/pdf/khar120.pdf

#### Hindi (Core) — Vitan (khvt1, 4 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/khvt101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/khvt102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/khvt103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/khvt104.pdf

#### Hindi (Elective) — Antra (khat1, 19 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/khat101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/khat102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/khat103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/khat104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/khat105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/khat106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/khat107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/khat108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/khat109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/khat110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/khat111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/khat112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/khat113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/khat114.pdf
- Ch 15: https://ncert.nic.in/textbook/pdf/khat115.pdf
- Ch 16: https://ncert.nic.in/textbook/pdf/khat116.pdf
- Ch 17: https://ncert.nic.in/textbook/pdf/khat117.pdf
- Ch 18: https://ncert.nic.in/textbook/pdf/khat118.pdf
- Ch 19: https://ncert.nic.in/textbook/pdf/khat119.pdf

#### Hindi (Elective) — Antral (khan1, 3 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/khan101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/khan102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/khan103.pdf

#### Mathematics — Mathematics (kemh1, 14 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kemh101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kemh102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kemh103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kemh104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kemh105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kemh106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/kemh107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/kemh108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/kemh109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/kemh110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/kemh111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/kemh112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/kemh113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/kemh114.pdf

#### Physics — Physics Part I (keph1, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/keph101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/keph102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/keph103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/keph104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/keph105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/keph106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/keph107.pdf

#### Physics — Physics Part II (keph2, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/keph201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/keph202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/keph203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/keph204.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/keph205.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/keph206.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/keph207.pdf

#### Chemistry — Chemistry Part I (kech1, 6 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kech101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kech102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kech103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kech104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kech105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kech106.pdf

#### Chemistry — Chemistry Part II (kech2, 3 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kech201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kech202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kech203.pdf

#### Biology — Biology (kebo1, 19 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kebo101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kebo102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kebo103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kebo104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kebo105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kebo106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/kebo107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/kebo108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/kebo109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/kebo110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/kebo111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/kebo112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/kebo113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/kebo114.pdf
- Ch 15: https://ncert.nic.in/textbook/pdf/kebo115.pdf
- Ch 16: https://ncert.nic.in/textbook/pdf/kebo116.pdf
- Ch 17: https://ncert.nic.in/textbook/pdf/kebo117.pdf
- Ch 18: https://ncert.nic.in/textbook/pdf/kebo118.pdf
- Ch 19: https://ncert.nic.in/textbook/pdf/kebo119.pdf

#### Accountancy — Financial Accounting-I (keac1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/keac101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/keac102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/keac103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/keac104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/keac105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/keac106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/keac107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/keac108.pdf

#### Business Studies (Commerce) — Business Studies (kebs1, 11 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kebs101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kebs102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kebs103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kebs104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kebs105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kebs106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/kebs107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/kebs108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/kebs109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/kebs110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/kebs111.pdf

#### Economics — Statistics for Economics (kest1, 9 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kest101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kest102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kest103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kest104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kest105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kest106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/kest107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/kest108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/kest109.pdf

#### Economics — Indian Economic Development (keec1, 10 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/keec101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/keec102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/keec103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/keec104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/keec105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/keec106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/keec107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/keec108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/keec109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/keec110.pdf

#### History — Themes in World History (kehs1, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kehs101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kehs102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kehs103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kehs104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kehs105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kehs106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/kehs107.pdf

#### Computer Science (IT) — Computer Science (kecs1, 11 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kecs101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kecs102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kecs103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kecs104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kecs105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kecs106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/kecs107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/kecs108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/kecs109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/kecs110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/kecs111.pdf

#### Informatics Practices (IT) — Informatics Practices (keip1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/keip101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/keip102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/keip103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/keip104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/keip105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/keip106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/keip107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/keip108.pdf

#### Psychology — Psychology (kepy1, 9 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/kepy101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/kepy102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/kepy103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/kepy104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/kepy105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/kepy106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/kepy107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/kepy108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/kepy109.pdf

### Class 12

#### English — Flamingo (lefl1, 13 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lefl101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lefl102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lefl103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lefl104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lefl105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/lefl106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/lefl107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/lefl108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/lefl109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/lefl110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/lefl111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/lefl112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/lefl113.pdf

#### English — Vistas (levt1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/levt101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/levt102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/levt103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/levt104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/levt105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/levt106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/levt107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/levt108.pdf

#### Hindi (Core) — Aroh (lhar1, 18 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lhar101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lhar102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lhar103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lhar104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lhar105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/lhar106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/lhar107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/lhar108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/lhar109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/lhar110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/lhar111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/lhar112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/lhar113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/lhar114.pdf
- Ch 15: https://ncert.nic.in/textbook/pdf/lhar115.pdf
- Ch 16: https://ncert.nic.in/textbook/pdf/lhar116.pdf
- Ch 17: https://ncert.nic.in/textbook/pdf/lhar117.pdf
- Ch 18: https://ncert.nic.in/textbook/pdf/lhar118.pdf

#### Hindi (Elective) — Antra (lhat1, 21 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lhat101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lhat102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lhat103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lhat104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lhat105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/lhat106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/lhat107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/lhat108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/lhat109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/lhat110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/lhat111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/lhat112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/lhat113.pdf
- Ch 14: https://ncert.nic.in/textbook/pdf/lhat114.pdf
- Ch 15: https://ncert.nic.in/textbook/pdf/lhat115.pdf
- Ch 16: https://ncert.nic.in/textbook/pdf/lhat116.pdf
- Ch 17: https://ncert.nic.in/textbook/pdf/lhat117.pdf
- Ch 18: https://ncert.nic.in/textbook/pdf/lhat118.pdf
- Ch 19: https://ncert.nic.in/textbook/pdf/lhat119.pdf
- Ch 20: https://ncert.nic.in/textbook/pdf/lhat120.pdf
- Ch 21: https://ncert.nic.in/textbook/pdf/lhat121.pdf

#### Hindi (Elective) — Antral (lhan1, 4 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lhan101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lhan102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lhan103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lhan104.pdf

#### Mathematics — Mathematics Part I (lemh1, 6 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lemh101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lemh102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lemh103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lemh104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lemh105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/lemh106.pdf

#### Mathematics — Mathematics Part II (lemh2, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lemh201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lemh202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lemh203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lemh204.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lemh205.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/lemh206.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/lemh207.pdf

#### Physics — Physics Part I (leph1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/leph101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/leph102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/leph103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/leph104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/leph105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/leph106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/leph107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/leph108.pdf

#### Physics — Physics Part II (leph2, 6 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/leph201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/leph202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/leph203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/leph204.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/leph205.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/leph206.pdf

#### Chemistry — Chemistry Part I (lech1, 5 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lech101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lech102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lech103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lech104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lech105.pdf

#### Chemistry — Chemistry Part II (lech2, 5 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lech201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lech202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lech203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lech204.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lech205.pdf

#### Biology — Biology (lebo1, 13 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lebo101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lebo102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lebo103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lebo104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lebo105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/lebo106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/lebo107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/lebo108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/lebo109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/lebo110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/lebo111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/lebo112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/lebo113.pdf

#### Accountancy — Accountancy Part I (leac1, 5 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/leac101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/leac102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/leac103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/leac104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/leac105.pdf

#### Business Studies (Commerce) — Business Studies Part I (lebs1, 8 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lebs101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lebs102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lebs103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lebs104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lebs105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/lebs106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/lebs107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/lebs108.pdf

#### Business Studies (Commerce) — Business Studies Part II (lebs2, 4 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lebs201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lebs202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lebs203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lebs204.pdf

#### Economics — Introductory Macroeconomics (leec1, 6 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/leec101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/leec102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/leec103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/leec104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/leec105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/leec106.pdf

#### History — Themes in Indian History II (lehs2, 4 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lehs201.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lehs202.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lehs203.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lehs204.pdf

#### History — Themes in Indian History III (lehs3, 4 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lehs301.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lehs302.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lehs303.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lehs304.pdf

#### Computer Science (IT) — Computer Science (lecs1, 13 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lecs101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lecs102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lecs103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lecs104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lecs105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/lecs106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/lecs107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/lecs108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/lecs109.pdf
- Ch 10: https://ncert.nic.in/textbook/pdf/lecs110.pdf
- Ch 11: https://ncert.nic.in/textbook/pdf/lecs111.pdf
- Ch 12: https://ncert.nic.in/textbook/pdf/lecs112.pdf
- Ch 13: https://ncert.nic.in/textbook/pdf/lecs113.pdf

#### Informatics Practices (IT) — Informatics Practices (leip1, 7 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/leip101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/leip102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/leip103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/leip104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/leip105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/leip106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/leip107.pdf

#### Psychology — Psychology (lepy1, 9 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/lepy101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/lepy102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/lepy103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/lepy104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/lepy105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/lepy106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/lepy107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/lepy108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/lepy109.pdf

#### Political Science — Contemporary World Politics (leps1, 9 chapters)
- Ch 01: https://ncert.nic.in/textbook/pdf/leps101.pdf
- Ch 02: https://ncert.nic.in/textbook/pdf/leps102.pdf
- Ch 03: https://ncert.nic.in/textbook/pdf/leps103.pdf
- Ch 04: https://ncert.nic.in/textbook/pdf/leps104.pdf
- Ch 05: https://ncert.nic.in/textbook/pdf/leps105.pdf
- Ch 06: https://ncert.nic.in/textbook/pdf/leps106.pdf
- Ch 07: https://ncert.nic.in/textbook/pdf/leps107.pdf
- Ch 08: https://ncert.nic.in/textbook/pdf/leps108.pdf
- Ch 09: https://ncert.nic.in/textbook/pdf/leps109.pdf

## Gaps / verify before insert
- Class 9 Science/SST/Hindi/Sanskrit, Class 11 Accountancy-II, Class 12 Accountancy-II/Microeconomics: official code not yet verified (hub only in content-books.md) — get code from ncert.nic.in/textbook.php then apply pattern above. No landing-page link inserted meanwhile.
- CBSE sample papers: get exact .pdf URLs from https://cbseacademic.nic.in/SQP_CLASSX_2026-27.html and Class XII equivalent (search confirmed 2026-27 SQPs+MS live there); insert only the .pdf file URLs, not those index pages.


# Gemini 4 Carbon (High) Checkpoint Report: gospels

- **Verifier Model:** `gemini-4-carbon-high` (Gemini 4 Carbon High)
- **Verified Slices:** 5
- **Updated:** 2026-11-28T10:22:02.065Z

## Book: John (`gospels-book-john`)
- **Status:** `PASS` (193s)

STATUS: PASS
- Greek Title/Etymology: PASS (`Κατὰ Ἰωάννην` / `Katà Iōánnēn` and Hebrew *Yôḥānān* meaning are exact).
- Greek Text/Key: PASS (exact NA28/SBLGNT diacritics, spelling, and transliterations `ho lógos`, `pròs tòn theón`, `eskḗnōsen`).
- ESV Wording: PASS (verbatim ESV for 1:1 and 1:14a; optional: `John 1:1, 14a` and `God. ...` since 14b is omitted).
- Geography/Route: PASS (`32.747N,35.339E` matches traditional Cana at Kafr Kanna; Sychar/Nablus and N–S corridor are accurate, though chs. 2–4 narrative sequence runs Cana→Jerusalem→Sychar→Cana).

## Book: Luke (`gospels-book-luke`)
- **Status:** `PASS` (49.3s)

STATUS: PASS
- Greek spelling & transliteration: PASS (`Κατὰ Λουκᾶν`/`Katà Loukân`, Luke 4:18a and 19:10 match NA28/SBLGNT—including `εἵνεκεν` and enclitic accentuation `ἔχρισέν με`—and key forms `ἔχρισεν=échrisen`, `τὸ ἀπολωλός=tò apolōlós` are exact).
- ESV wording: PASS (Luke 4:18a and 19:10 match ESV verbatim).
- Geography & route: PASS (`32.702N,35.298E` accurately marks Nazareth; `Nazareth → Jericho → Jerusalem → Emmaus` across `Israel / West Bank` accurately reflects Luke's narrative route).

## Book: Mark (`gospels-book-mark`)
- **Status:** `PASS` (104.6s)

STATUS: PASS
- Title & Greek Spelling: PASS (`Κατὰ Μᾶρκον` / `Katà Mârkon` and Mark 1:15; 10:45 match NA28/UBS5/SBLGNT orthography, breathings, accents, and punctuation).
- Key Transliterations: PASS (`kairós`, `metanoeîte`, `euangelíō`, `lýtron` are accurate, with `καιρός` properly restoring the lexical acute).
- ESV Wording: PASS (exact verbatim match to ESV for both Mark 1:15 and 10:45).
- Geography & Route: PASS (`32.881N,35.575E` accurately locates Tell Hum/Capernaum; `Capernaum → Caesarea Philippi (Banias) → Jerusalem` matches Mark's narrative arc).

## Book: Matthew (`gospels-book-matthew`)
- **Status:** `PASS` (43.5s)

STATUS: PASS
- Hebrew/Aramaic/Greek Spelling: PASS (`Κατὰ Μαθθαῖον` / `Katà Maththaîon`, Hebrew etymology "Gift of YHWH", NA28/SBLGNT text of Matthew 5:3, 17, diacritics, enclitics, and key transliterations are exact).
- ESV Wording: PASS (Matthew 5:3 and 5:17 match the ESV text, capitalization, and punctuation verbatim).
- Geography/Route: PASS (`32.881N, 35.556E` accurately locates the Mount of Beatitudes in the Capernaum hills along the northwest shore of Lake Kinneret, Israel, matching the setting of Matthew 5).

## Hero Path: Jesus of Nazareth (`gospels-path-jesus`)
- **Status:** `NEEDS_FIXES` (103.8s)

STATUS: NEEDS_FIXES
- Spelling (`יֵשׁוּעַ` / `Ἰησοῦς`): PASS
- 10 (ESV): Change to `district of Tyre and Sidon` (Matt 15:21) or `region of Tyre` (Mark 7:24).
- 16 (ESV): Ascension reads `the mount called Olivet` (Acts 1:12) / `Bethany` (Luke 24:50).
- Route 6–7: Insert `Jerusalem/Judea` (John 2:13–4:3) before `7.Sychar` (northbound from Judea, not south from Cana).
- Route 15–16: Insert `Jerusalem` (plus `Galilee`, Matt 28:16) before `16` (40 days post-Easter, May 30 CE).
- Coords: PASS except shift `12.Jericho` to Herodian Jericho (`31.852N,35.433E`).

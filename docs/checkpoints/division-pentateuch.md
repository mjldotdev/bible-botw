# Gemini 4 Carbon (High) Checkpoint Report: pentateuch

- **Verifier Model:** `gemini-4-carbon-high` (Gemini 4 Carbon High)
- **Verified Slices:** 8
- **Updated:** 2026-11-28T10:22:02.065Z

## Books: Deuteronomy (`pentateuch-b03`)
- **Status:** `PASS` (233.3s)

STATUS: PASS
- Book & Title (`דְּבָרִים` / `Deḇārîm` = "Words"): PASS
- Geography & Coordinates (Mount Nebo & Plains of Moab; `31.768N,35.725E` | Madaba Governorate, Jordan): PASS
- Hebrew Text (Deuteronomy 6:4–5): PASS
- Key Transliterations (`šemaʿ`, `ʾeḥāḏ`, `leḇāḇḵā`, `nap̄šeḵā`, `meʾōḏeḵā`): PASS
- ESV Wording (Deuteronomy 6:4–5): PASS

## Book: Exodus (`pentateuch-book-exodus`)
- **Status:** `PASS` (97.6s)

STATUS: PASS
- Book & Title (`שְׁמוֹת` / `Šemôṯ` = "Names"): PASS
- Geography (`Mount Sinai (Horeb)`, `28.539N,33.975E | Sinai Peninsula, Egypt`): PASS (matches traditional Jabal Musa coordinates and the Horeb/Sinai setting of Exod 3:14 and chs. 19–40)
- Hebrew Text (Exodus 3:14): PASS (exact Masoretic consonants, niqqud, maqqef, and sof pasuq)
- Key Transliterations (`ʾehyeh ʾăšer ʾehyeh`, `Mōšeh`, `šelāḥanî`): PASS
- ESV Wording: PASS (exact wording, capitalization, and punctuation)

## Book: Genesis (`pentateuch-book-genesis`)
- **Status:** `PASS` (91.9s)

STATUS: PASS
- Hebrew Title & Key: PASS (MT vocalization, bgdkpt spirantization, and transliterations are exact; lexical `תֹּהוּ` vs. contextual post-vocalic `תֹהוּ` in v. 2 is standard)
- Hebrew Text (Gen 1:1–2): PASS (exact BHS/Leningrad consonants and niqqud, including furtive patach in `וְרוּחַ` and pausal `הַמָּיִם׃`)
- ESV Wording: PASS (verbatim ESV text and punctuation)
- Geography & Route: PASS (`30.962N,46.103E` pinpoints Tell el-Muqayyar/Ur in Dhi Qar, Iraq; Dhi Qar → Hebron, West Bank accurately maps the named patriarchal anchors, though the full narrative routes via Haran and closes in Goshen, Egypt)

## Book: Leviticus (`pentateuch-book-leviticus`)
- **Status:** `PASS` (132.3s)

STATUS: PASS
- Book title & Hebrew (`וַיִּקְרָא`/`Wayyiqrāʾ`="And He called"): PASS
- Hebrew text (Leviticus 19:18): PASS (consonants, pointing, dageshim, maqqefs, pausal `עַמֶּךָ`, plene `כָּמוֹךָ`, and `אֲנִי יְהוָה׃` match MT)
- Key transliterations (`weʾāhaḇtā`, `lerēʿăḵā`, `kāmôḵā`): PASS
- ESV wording: PASS (exact verbatim wording and punctuation)
- Geography/route: PASS (Plain of ar-Rahah at `28.57N,33.96E` in South Sinai, Egypt accurately places the Mount Sinai encampment of Lev 1:1; 27:34 northwest of Jebel Musa)

## Book: Numbers (`pentateuch-book-numbers`)
- **Status:** `PASS` (237.2s)

STATUS: PASS
- Hebrew title & key: PASS (`בְּמִדְבַּר`/`Bemiḏbar`, `weyišmereḵā`, `pānāyw`, `šālôm` have exact Masoretic pointing and consistent transliteration).
- Hebrew text (Numbers 6:24–26): PASS (all 15 words, vocalization, sin/shin dots, and pausal/energic forms like `וִיחֻנֶּךָּ` match WLC/BHS).
- ESV wording: PASS (verbatim match, including "to shine", casing, and semicolons).
- Geography & route: PASS (`30.648N,34.422E` pinpoints Tell el-Qudeirat in NE Sinai by the Negev border, the central hub of Numbers; note 6:24–26 itself occurs before leaving Sinai in 10:11).

## Hero Path: Abraham (`pentateuch-path-abraham`)
- **Status:** `PASS` (105.1s)

STATUS: PASS
- Hebrew (`אַבְרָהָם`): PASS (exact Masoretic vocalization, Gen 17:5).
- ESV Wording: PASS (`Ur of the Chaldeans`, `Haran`, `Shechem`, `Bethel`, `Egypt`, `Hebron (Mamre)`, `Beersheba`, `Land of Moriah`, and `Machpelah` match ESV Gen 11–25).
- Geography & Coordinates: PASS (accurate coordinates for Tell el-Muqayyar, Harran, Tell Balata, Beitin, Avaris/Delta, Ramat el-Khalil, Tel Be'er Sheva, Temple Mount, and Cave of the Patriarchs).
- Route & Chronology: PASS (follows canonical Gen 11–25 sequence and consistent 2166–1991 BCE chronology; minor detours like Hobah and Gerar reasonably omitted).

## Hero Path: Joseph (`pentateuch-path-joseph`)
- **Status:** `NEEDS_FIXES` (202.7s)

STATUS: NEEDS_FIXES
- Hebrew (`יוֹסֵף`): PASS
- ESV wording: PASS (all six toponyms match Gen 37–50 ESV)
- Stops 1–3, 6: PASS
- 4.Egypt: `4.Egypt(29.845N,31.251E,c. 1898–1876 BCE)` (use Memphis near On, Gen 41:45; Avaris sits <1 km from Stop 5, collapsing Gen 46:29, and date omits 1885–1876 BCE)
- 5.land of Goshen: PASS with Stop 4 at Memphis (or `30.558N,31.883E`, Wadi Tumilat)
- 7.Egypt: `7.Egypt(29.845N,31.251E,c. 1859–1805 BCE)` (returned c. 1859 BCE, Gen 50:14; died c. 1805 BCE, Gen 50:26)

## Hero Path: Moses & The Exodus (`pentateuch-path-moses`)
- **Status:** `PASS` (66s)

STATUS: PASS
- Hebrew (`מֹשֶׁה`): PASS (exact Masoretic consonantal text and vowel pointing).
- ESV Wording: PASS (matches ESV rendering throughout, including `Raamses` in Exod 1:11 vs. `Rameses` in Exod 12:37, and exact hyphenation/casing for `Kadesh-barnea` and `Ezion-geber`).
- Geographic Coordinates: PASS (accurate coordinates for Qantir/Avaris, Midian, Jebel Musa, northern Suez crossing, Western Sinai route, Tell el-Qudeirat, Tell el-Kheleifeh, and Mount Nebo).
- Route & Chronology: PASS (faithful narrative sequence from Exod 1 to Deut 34 and internally consistent early-date chronology, c. 1526–1406 BCE).

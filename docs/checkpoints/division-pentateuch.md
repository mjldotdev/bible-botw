# Gemini 4 Carbon (High) Checkpoint Report: pentateuch

- **Verifier Model:** `gemini-4-carbon-high` (Gemini 4 Carbon High)
- **Verified Slices:** 8
- **Updated:** 2026-11-28T09:37:20.962Z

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
- **Status:** `NEEDS_FIXES` (249.5s)

STATUS: NEEDS_FIXES
- Title & Gloss (`וַיִּקְרָא/Wayyiqrāʾ="And He called"`): PASS
- Leviticus 19:18 Hebrew (MT): PASS
- Key Transliterations (`weʾāhaḇtā`, `lerēʿăḵā`, `kāmôḵā`): PASS
- ESV Wording: PASS
- Geography / Route: Route setting (`Foot of Mount Sinai (Tabernacle)`, `South Sinai, Egypt`) is accurate, but `28.62N,33.92E` lies ~8–10 km NW of the mountain; change to `(28.57N,33.96E | South Sinai, Egypt)` for the Plain of ar-Rahah encampment at the foot of Jebel Musa (or `28.56N,33.98E` at St. Catherine's Monastery).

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
- **Status:** `NEEDS_FIXES` (84.6s)

STATUS: NEEDS_FIXES
- Hebrew (`יוֹסֵף`): PASS
- ESV wording: PASS (`Valley of Hebron`, `Shechem`, `Dothan`, `land of Goshen`), except Stop 4 should be `Egypt` (Gen 37:36; 39:1), not `On`.
- Stops 1–3, 5: PASS
- Stop 4 (`On`): Fix to `Egypt` (Memphis `29.845N,31.251E` or Avaris `30.787N,31.822E`, c. 1898–1885 BCE); `On` (`30.129N,31.308E`) only appears c. 1885 BCE as Potiphera's city (Gen 41:45), not Joseph's enslavement/prison site.
- Route end: Add c. 1859 BCE burial trip to `Machpelah` (`31.525N,35.111E`) and return to `Egypt` (Gen 50:13–14).

## Hero Path: Moses & The Exodus (`pentateuch-path-moses`)
- **Status:** `NEEDS_FIXES` (139.8s)

STATUS: NEEDS_FIXES
- Hebrew Spelling (`מֹשֶׁה`): PASS
- ESV Wording: PASS (`Raamses`, `Rameses`, and `Kadesh-barnea` match ESV).
- Site Coordinates: PASS
- Dates (Stops 2, 8): Update Stop 2 to `c. 1486–1446 BCE` and Stop 8 to `c. 1445–1407 BCE` (covers 40th-year return, Num 20:1).
- Route (Stop 8 -> 9): Direct line crosses Canaan and the Dead Sea; insert `9.Elath & Ezion-geber(29.547N,34.98E,c. 1406 BCE)` (Deut 2:8) before `10.Mount Nebo` for the Edom detour (Num 21:4).

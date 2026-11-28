# Gemini 4 Carbon (High) Checkpoint Report: pentateuch

- **Verifier Model:** `gemini-4-carbon-high` (Gemini 4 Carbon High)
- **Verified Slices:** 5
- **Updated:** 2026-11-28T09:05:31.127Z

## Books: Genesis, Exodus (`pentateuch-b01`)
- **Status:** `NEEDS_FIXES` (171.9s)

STATUS: NEEDS_FIXES
- [1] Genesis: In `Key`, change `תֹהוּ וָבֹהוּ=tōhû wāḇōhû` to `תֹהוּ וָבֹהוּ=ṯōhû wāḇōhû` (matching contextual undageshed `ת` after `הָיְתָה` in Gen 1:2 and spirantized `ḇ`/`p̄`/`ṯ` elsewhere) or add standalone dagesh lene: `תֹּהוּ וָבֹהוּ=tōhû wāḇōhû`. Verse Hebrew, ESV wording, and Ur/Hebron geography (`30.962N,46.103E`) PASS.
- [2] Exodus: PASS (Masoretic Hebrew, Key transliterations, verbatim ESV wording, and traditional Mount Sinai/Jebel Musa coordinates `28.539N,33.975E` in Sinai Peninsula, Egypt are accurate).

## Books: Deuteronomy (`pentateuch-b03`)
- **Status:** `PASS` (233.3s)

STATUS: PASS
- Book & Title (`דְּבָרִים` / `Deḇārîm` = "Words"): PASS
- Geography & Coordinates (Mount Nebo & Plains of Moab; `31.768N,35.725E` | Madaba Governorate, Jordan): PASS
- Hebrew Text (Deuteronomy 6:4–5): PASS
- Key Transliterations (`šemaʿ`, `ʾeḥāḏ`, `leḇāḇḵā`, `nap̄šeḵā`, `meʾōḏeḵā`): PASS
- ESV Wording (Deuteronomy 6:4–5): PASS

## Hero Path: Abraham (`pentateuch-path-abraham`)
- **Status:** `NEEDS_FIXES` (76.1s)

STATUS: NEEDS_FIXES
- Hebrew (`אַבְרָהָם`): PASS
- ESV wording: Change 5 to `Egypt` (Gen 12:10) and 8 to `Land of Moriah (Jerusalem)` (Gen 22:2; `Mount Moriah` appears only in 2 Chr 3:1). Others PASS.
- Coordinates: Fix 4.Bethel to `31.926N,35.238E` (Beitin), 6.Hebron (Mamre) to `31.551N,35.101E` (Ramat el-Khalil), 7.Beersheba to `31.245N,34.841E` (Tel Be'er Sheva). Others PASS.
- Route: Date 1.Ur earlier (`c. 2095 BCE`, Gen 11:31); insert return stops `Bethel` after 5 (Gen 13:3) and `Beersheba` after 8 (Gen 22:19).

## Hero Path: Joseph (`pentateuch-path-joseph`)
- **Status:** `NEEDS_FIXES` (239s)

STATUS: NEEDS_FIXES
- Hebrew (`יוֹסֵף`): PASS
- ESV Wording: Replace `Memphis & On (Heliopolis)` with `On` (Gen 41:45; Genesis ESV omits Memphis and Heliopolis). Use `land of Goshen` or `Goshen` (Gen 46:28; lowercase `land`).
- Stops 1, 2, 4 Coords/Dates: PASS
- Route: Insert `Shechem(32.214N,35.282E,c. 1898 BCE)` between Valley of Hebron and Dothan (Gen 37:14).
- Stop 3 Coords/Timeline: `29.85N,31.25E` is Memphis (~32 km SW of On). Fix to `On(30.129N,31.308E,c. 1885 BCE)` (note: arrived in Egypt `c. 1898 BCE`, Gen 39:1; married into On `c. 1885 BCE`, Gen 41:45–46).

## Hero Path: Moses & The Exodus (`pentateuch-path-moses`)
- **Status:** `NEEDS_FIXES` (56.9s)

STATUS: NEEDS_FIXES
- Hebrew (`מֹשֶׁה`): PASS
- Step 1 ESV wording: Change `Pi-Rameses` to `Raamses` (Exod 1:11) or `Rameses` (Gen 47:11).
- Step 5 ESV wording: Change `Yam Suph (Sea of Reeds)` to `Red Sea` (Exod 13:18; "Sea of Reeds" is footnote-only in ESV).
- Other ESV place names: PASS
- Chronology: Change Step 1 to `c. 1526–1486 BCE` (birth to flight), Step 2 to `c. 1486 BCE`, Step 7 to `c. 1446–1445 BCE`, and Step 8 arrival to `c. 1445 BCE` (Num 10:11; 13:20).
- Coordinates & route order: PASS

# Gemini 4 Carbon (High) Checkpoint Report: major-prophets

- **Verifier Model:** `gemini-4-carbon-high` (Gemini 4 Carbon High)
- **Verified Slices:** 5
- **Updated:** 2026-11-28T10:22:02.065Z

## Book: Daniel (`major-prophets-book-daniel`)
- **Status:** `NEEDS_FIXES` (199.8s)

STATUS: NEEDS_FIXES
- Name/Hebrew: PASS
- Aramaic (Dan 7:13–14): Replace `עָלַם׃` with `עָלַם ...` (false mid-verse sof pasuq; v. 14 continues). All consonants and vowel pointings PASS.
- Key: Change `keḇar` to `kəḇar` (vocal sheva is `ə` in SBL academic style; `e` marks segol); `ʾĕnāš` and `šolṭān ʿālam` PASS.
- ESV: Fix mid-sentence casing/punctuation to `"... and behold, with the clouds of heaven there came one like a son of man, ... And to him was given dominion and glory and a kingdom, ... his dominion is an everlasting dominion, ..."`
- Geography: PASS

## Book: Ezekiel (`major-prophets-book-ezekiel`)
- **Status:** `PASS` (153.9s)

STATUS: PASS
- Hebrew/Transliteration: PASS (`יְחֶזְקֵאל`/`Yeḥezqēʾl`="God strengthens", Masoretic consonants/pointing of Ezekiel 36:26—including defective `וַהֲסִרֹתִי` and dagesh/spirantization in `בְּקִרְבְּכֶם` and `מִבְּשַׂרְכֶם`—and Key SBL transliterations `lēḇ hāʾeḇen / lēḇ bāśār`, `rûaḥ ḥăḏāšāh` are exact).
- ESV Wording: PASS (verbatim match to Ezekiel 36:26 ESV, including punctuation).
- Geography/Route: PASS (Chebar Canal / *nār Kabari* near Nippur in Babylonia matches Ezekiel's exilic setting; `32.126N, 45.23E` accurately pinpoints Tell Nuffar [Nippur] in Al-Qadisiyyah Governorate, Southern Iraq).

## Book: Isaiah (`major-prophets-book-isaiah`)
- **Status:** `PASS` (189.8s)

STATUS: PASS
- Book & Name: PASS (`[23] Isaiah`, `יְשַׁעְיָהוּ` / `Yešaʿyāhû` = "YHWH is salvation").
- Geography & Route: PASS (`Jerusalem (Upper Pool & Temple)` fits Isa 6:1; 7:3; 36:2; `31.78N,35.226E` accurately marks Jerusalem's NW Old City between the Upper Pool area and Temple Mount).
- Hebrew Spelling (Isa 53:5): PASS (matches BHS/WLC, including defective `מִפְּשָׁעֵנוּ`, `מֵעֲוֺנֹתֵינוּ`, `וּבַחֲבֻרָתוֹ`, and `נִרְפָּא־לָנוּ׃`).
- Key Transliterations: PASS (`meḥōlāl`, `šelômēnû`, `ḥăḇurāṯô`).
- ESV Wording: PASS (exact ESV text and punctuation).

## Book: Lamentations (`major-prophets-book-lamentations`)
- **Status:** `NEEDS_FIXES` (187.5s)

STATUS: NEEDS_FIXES
- Hebrew/Transliteration: PASS (`אֵיכָה`/`ʾÊḵāh`, MT Lamentations 3:22–23 pointing, and transliterations `raḥămāyw`, `ḥasḏê YHWH`, `ʾĕmûnāṯeḵā`—including pausal `-ṯeḵā`—are exact).
- ESV Wording: PASS (Lamentations 3:22–23 text, `LORD` capitalization, and punctuation match ESV verbatim).
- Geography/Coordinates: Change `31.774N,35.226E` to `31.777N,35.234E` (`@ Ruined Jerusalem (31.777N,35.234E | Old City, Jerusalem)`). At `31.774°N`, the Old City's western wall runs near `35.228°E`, putting `31.774N,35.226E` ~200 m outside the walls in Yemin Moshe/Hinnom Valley rather than inside the Old City/586 BC Jerusalem.

## Hero Path: Daniel & The Exile-Return (`major-prophets-path-daniel-exile`)
- **Status:** `NEEDS_FIXES` (117.9s)

STATUS: NEEDS_FIXES
- Hebrew (דָּנִיֵּאל): PASS
- ESV Wording: Change `Susa (Shushan)` to `Susa` (`Susa the citadel`, Dan 8:2, Neh 1:1; ESV omits KJV "Shushan"). `Riblah`, `Chebar canal` (lowercase *canal*, Ezek 1:1), and `Water Gate` PASS.
- Stops 1 & 5 (Jerusalem): Coords/route PASS (`538–444 BCE` covers Neh 8:1).
- Stop 2 (Riblah): Coords/Orontes corridor PASS; use `605–586 BCE` to fix date regression.
- Stop 3 (Babylon/Chebar): Coords hit Babylon; Chebar/Nippur lies SE (`32.126N,45.231E`).
- Stop 4 (Susa): Coords PASS; fix dates to `c. 550–445 BCE` (Dan 8:2 was c. 550 BCE; 536 BCE in Dan 10:4 was the Tigris).

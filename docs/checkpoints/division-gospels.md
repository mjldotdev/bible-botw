# Gemini 4 Carbon (High) Checkpoint Report: gospels

- **Verifier Model:** `gemini-4-carbon-high` (Gemini 4 Carbon High)
- **Verified Slices:** 5
- **Updated:** 2026-11-28T09:37:20.961Z

## Book: John (`gospels-book-john`)
- **Status:** `PASS` (193s)

STATUS: PASS
- Greek Title/Etymology: PASS (`Κατὰ Ἰωάννην` / `Katà Iōánnēn` and Hebrew *Yôḥānān* meaning are exact).
- Greek Text/Key: PASS (exact NA28/SBLGNT diacritics, spelling, and transliterations `ho lógos`, `pròs tòn theón`, `eskḗnōsen`).
- ESV Wording: PASS (verbatim ESV for 1:1 and 1:14a; optional: `John 1:1, 14a` and `God. ...` since 14b is omitted).
- Geography/Route: PASS (`32.747N,35.339E` matches traditional Cana at Kafr Kanna; Sychar/Nablus and N–S corridor are accurate, though chs. 2–4 narrative sequence runs Cana→Jerusalem→Sychar→Cana).

## Book: Luke (`gospels-book-luke`)
- **Status:** `NEEDS_FIXES` (77.1s)

STATUS: NEEDS_FIXES
- Greek text (Luke 4:18; 19:10): PASS
- Title: `Κατὰ Λουκᾶν/Katà Loukân` PASS; move editorial note outside literal gloss quotes: `"According to Luke" (Companion of Paul)`.
- Key: Change `ἔχρισέν=échrisen` to `ἔχρισεν=échrisen` (drop secondary enclitic acute induced by `με` when cited standalone); `τὸ ἀπολωλός=tò apolōlós` PASS.
- ESV wording: PASS
- Geography/Route: `32.702N,35.298E` PASS (Nazareth); change route/region to `Nazareth → Jericho → Jerusalem → Emmaus, Israel / West Bank` (Jericho lies in the West Bank, and "Jerusalem Corridor" denotes only Jerusalem's western approach).

## Book: Mark (`gospels-book-mark`)
- **Status:** `NEEDS_FIXES` (43.5s)

STATUS: NEEDS_FIXES
- Greek/Spelling: Add `καὶ γὰρ` before `ὁ υἱὸς` in 10:45 to match ESV "For even"; fix key accent `καιρός=kairós` (acute on lemma, not grave `καιρὸς`); move `(Peter’s interpreter)` outside `"According to Mark"` (Papias gloss, not in Greek title).
- ESV Wording: PASS on verbatim wording (1:15; 10:45); punctuate ellipsis as `gospel. ... For`.
- Geography/Route: `32.881N,35.575E` locates Capernaum (`Tell Hum`) only; add `33.249N,35.694E` for Caesarea Philippi (`Banias`, foot of Mt. Hermon/Golan Heights) and Jerusalem (`31.778N,35.235E`) to reflect Mark’s Galilee-to-Jerusalem route (10:45 is en route to Jerusalem).

## Book: Matthew (`gospels-book-matthew`)
- **Status:** `NEEDS_FIXES` (88.4s)

STATUS: NEEDS_FIXES
- Title: PASS (`Κατὰ Μαθθαῖον` / `Katà Maththaîon` matches NA28; Heb. *Mattityāhû* = "Gift of YHWH").
- Greek Text: PASS (exact NA28 Matt 5:3, 17 spelling, breathings, accents, and punctuation).
- Key: `πτωχοὶ=ptōchoí` -> `πτωχοί=ptōchoí` (isolated form takes acute, not contextual grave; or `πτωχοὶ=ptōchoì` to match the clause token).
- ESV Wording: `heaven... Do` -> `heaven. ... Do` (verbatim ESV wording, but restore v. 3's final period to match ESV and `οὐρανῶν. ...`).
- Geography: PASS (`32.881N,35.556E` accurately locates the Mount of Beatitudes on NW Lake Kinneret).

## Hero Path: Jesus of Nazareth (`gospels-path-jesus`)
- **Status:** `NEEDS_FIXES` (121.1s)

STATUS: NEEDS_FIXES
- Spelling (יֵשׁוּעַ / Ἰησοῦς): PASS
- Stops 1–2, 7, 10–14: PASS
- Stop 3: Date `c. 3 BCE – 27 CE` (closes post-Egypt gap, Matt 2:19–23).
- Stop 4: ESV `Bethany across the Jordan` (John 1:28).
- Stop 5: ESV `Wilderness of Judea (Quarantal)` (Matt 3:1).
- Stop 6: ESV `Cana in Galilee` (John 2:1).
- Stop 8: Visited going north from Judea (John 4:3–5), not Capernaum.
- Stop 9: Bethsaida Plain `32.896N,35.616E` (`32.825N` is Kursi).
- Stop 15: Split `Emmaus` (`31.808N,35.11E`) -> `Mount of Olives` (`31.778N,35.246E`).

# Breath of the Word — Design System & Cartographic Philosophy

## Movement & Emotional Concept
**Luminous Relic Cartography.**  
An interactive ancient-slate atlas for modern Bible readers and visual explorers, designed to slow down, trace real footsteps across history, and taste the original Hebrew, Aramaic, and Koine Greek before English translation. The mood is contemplative adventure: dark hand-carved obsidian slate lit by parchment warmth, Sheikah-inspired cyan illumination, covenant amber, and emerald Hero's Path trails.

## Art Foundations
- **Elements:** Contour linework (topographic elevation & ancient highways), layered obsidian-and-parchment surfaces, restrained OKLCH value steps, subtle compass/eye geometry, generous negative space around the living map canvas.
- **Principles:** Asymmetric balance (full-bleed interactive map anchored by light diegetic HUD corners), focal emphasis (the glowing Hero's Path and active waypoint), disciplined hierarchy (Original Script → Interlinear Lexicon → Preserved Nuance → ESV Translation).
- **What we will NOT do:** No SaaS metric cards, no kickers/eyebrows above headings, no gradient text, no emoji icons, no heavy opaque clutter covering the map, no artificial paywalls or forced multi-step modals blocking reading.

## Renderer Decision
- **Selected:** High-DPI 2D Canvas + crisp SVG overlay with genuine Web Mercator projection over Natural Earth 1:50m coastlines & modern political borders (`world-atlas` + `topojson-client`).
- **Why:** Autonomous `/goal` selection. A *Breath of the Wild* Sheikah Slate atlas requires razor-sharp vector coastlines, instant 60fps Hero's Path scrubbing, crisp cartographic typography at every zoom level, seamless ancient↔modern political overlay blending, and 100% deterministic offline & headless rendering.

## Color System (OKLCH + Hex Equivalents — WCAG AA Verified ≥ 4.5:1)
- `--slate-abyss`: `#0d1216` (`oklch(0.18 0.015 230)`) — Deep sea & outer map canvas
- `--slate-land`: `#171f24` (`oklch(0.24 0.018 225)`) — Ancient landmass relief base
- `--slate-panel`: `#131a20` (`oklch(0.21 0.018 228)`) — Elevated Sheikah Slate drawer & HUD backdrop
- `--slate-raised`: `#1c262e` (`oklch(0.27 0.020 225)`) — Interactive controls & raised lexical chips
- `--ink-parchment`: `#efe6d5` (`oklch(0.92 0.025 82)`) — Primary body & scripture reading ink (~13.8:1 on `--slate-panel`)
- `--ink-sand`: `#c4b89f` (`oklch(0.79 0.032 82)`) — Secondary warm-tinted ink (~8.7:1 on `--slate-panel`, derived from parchment hue, never generic gray)
- `--ink-muted`: `#96a3ad` (`oklch(0.71 0.022 230)`) — Quiet metadata & coordinate readouts (~6.2:1 on `--slate-panel`)
- `--cyan-relic`: `#4de1ff` (`oklch(0.84 0.14 212)`) — Illuminated waypoints, synchronized towers, active selection (~11.6:1 on `--slate-panel`)
- `--amber-covenant`: `#f0b342` (`oklch(0.80 0.15 78)`) — Undiscovered waypoints, covenants, original-text emphasis (~10.4:1 on `--slate-panel`)
- `--emerald-path`: `#4df296` (`oklch(0.86 0.18 152)`) — Hero's Path Mode glowing trail & active character beacon (~12.4:1 on `--slate-panel`)
- `--crimson-trial`: `#f06c5b` (`oklch(0.68 0.17 28)`) — Trials, exiles, battles, and crisis markers along Hero's Path (~6.1:1 on `--slate-panel`)

## Typography (Self-Hosted `@fontsource` — Zero System Display Fallbacks)
- **Display / Cartography:** `Cinzel` (500, 600, 700) — Engraved atlas titles, book headings, tower banners
- **Scripture & Storytelling Body:** `EB Garamond` (400, 500, 600, italic) — Long-form narrative, ESV quotations, historical context (60–72ch comfortable measure)
- **HUD & Precision Readouts:** `Outfit` (400, 500, 600) — Controls, tabular coordinates, timeline years, lexicon metadata
- **Original Biblical Hebrew & Aramaic:** `Frank Ruhl Libre` (400, 500, 700) — Vocalized RTL script with clear niqqud rendering
- **Original Koine Greek:** `Gentium Plus` (400, 700, italic) — Scholarly polytonic Greek accents and breathing marks

## Layout & Spatial Architecture
```
+-----------------------------------------------------------------------+
| [Brand + Tower Sync]    [ Atlas | Books | Compendium | Journal ] [HUD]|
|                                                                       |
|  [Mini Controls]            LIVING BIBLICAL ATLAS              [Drawer|
|  Zoom / Center              (Full-Viewport Canvas)              when  |
|  Pilgrim / Sensor          Ancient + Modern Overlay             open] |
|  Stamps                    Hero's Path Glowing Trail                  |
|                                                                       |
| [Lat/Lon + Region]   [ HERO'S PATH TIMELINE / ACTION BAR ]    [Scale] |
+-----------------------------------------------------------------------+
```

## Motion Thesis
- **Focal moment:** Tower Synchronization radial cyan scan wave & Hero's Path glowing trail drawing across the map as the timeline advances.
- **Continuity:** Smooth spring-decelerating camera pan/zoom (`cubic-bezier(0.16, 1, 0.3, 1)`) when leaping to a book, waypoint, or Hero's Path step.
- **Feedback:** Immediate crisp state shift when illuminating a waypoint (Amber → Cyan), clicking an original-language word chip, or dropping a stamp.
- **Budget & Reduced Motion:** Canvas animates only during active playback, subtle ambient wind motes (pauses under `prefers-reduced-motion` and when tab is hidden), zero layout-thrashing CSS animations.

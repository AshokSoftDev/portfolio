# Cinematic asset handoff

## Supplied assets · 15 December 2026

All nine stems below have an MP4 and WebM in `public/assets/videos/`, a WebP in `public/assets/posters/` and a second WebP in `public/assets/images/`. No requested files are missing. Sizes below are decimal MB rounded to two places. Dimensions and durations are from Chrome decoding the WebM sources.

| Stem | Composition | WebM | MP4 | WebM dimensions |
| --- | --- | ---: | ---: | --- |
| hero-neural-core | Opening | 5.42 | 4.52 | 1920 × 1080 |
| engineer-workspace | About and career | 1.06 | 1.37 | 1280 × 720 |
| liquid-transition | Project index, plays once | 1.00 | 1.40 | 1280 × 720 |
| primetalk-ai | Front office | 1.85 | 1.79 | 1280 × 720 |
| primevoice | Cloud telephony | 2.43 | 2.29 | 1280 × 720 |
| scribe4me | Clinical suite overview | 2.51 | 2.31 | 1280 × 720 |
| voiceehr | Clinical workflow | 1.55 | 1.71 | 1280 × 720 |
| engineering-architecture | Systems and skills | 2.34 | 2.24 | 1280 × 720 |
| contact-portal | Contact | 1.26 | 1.51 | 1280 × 720 |

The eight-second films are served as supplied. The manifest prefers WebM and falls back to MP4. The hero WebM is the largest asset. Consider a lighter export if testing on real connections indicates a delay. The supplied hero has a visible sparkle mark near the lower right. Review it and the marks on the other clips before publishing.

Edit `src/data/manifest.ts` for focus, overlays, fallback and looping. Rebuild or restart Vite after replacing files. Preserve matching poster framing. The two filament WebPs remain as an independent hero fallback. At 760px and below, on constrained connections and with reduced motion, visitors see stills. No runtime conversion is needed.

## Original generation notes

The following are creative references for alternate exports. The inventory above describes the current encodes. Retain landscape framing, subjects on the right and dark space for text on the left. For engineer-workspace, frame a desk and two monitors at the right of a quiet violet studio. Use a slow camera push and return. For the transition use the current liquid-transition filename.

### Shared direction

Prepend this to every image prompt below. “Photograph a precision optical instrument in a black studio. Obsidian #050505 negative space, carbon #15151B material, electric violet #7950F2 backlight, narrow ice-blue #55DFFF rim, platinum specular highlights. Physically plausible refraction, fine silica fibers, deep shadows, subtle bloom, premium macro lens. No lettering, people, logos, interface, data or watermarks.”

For each motion prompt, use the approved still as the first and last frame in Google Flow. Lock exposure, color and focus. Keep the subject intact. Use one continuous, silent, seamless cycle at 24 fps without cuts, flashes or scene changes. Export fast-start H.264 MP4, optionally VP9 WebM. Preserve exact framing between formats. Stills have no motion or loop. The shared direction and matching row together form the complete prompts for each named file.

| Section and reference files | Framing, composition and text safety | Delivery budget | Image prompt | Google Flow direction |
| --- | --- | --- | --- | --- |
| Hero · hero-neural-core.webp, hero-neural-core.mp4, hero-neural-core.webm | 16:9, 2560×1440 still, 1920×1080 video. Core at 73% x, 50% y. Keep left 46% and top and bottom 12% dark. Mobile crops around the core. | ≤350 KB still, 8 s, ≤4 MB MP4 or ≤3 MB WebM | Suspend a spherical neural core of braided luminous optical filaments. Violet strands curl around an indigo cavity, with a fine cyan wave escaping right. | Slowly arc two degrees and return while a soft signal passes around the shell. |
| Primetalk AI · primetalk-ai.webp, primetalk-ai.mp4 | 4:3, 1600×1200 still, 1280×960 video. Centered, 15% clear perimeter, copy outside. | ≤230 KB, 6 s ≤2 MB | Form a voice wave from a bank of clear vertical glass rods over a graphite base. | Fixed lens, one violet pulse crosses the rods and fades. |
| PrimeVoice · primevoice.webp, primevoice.mp4 | 4:3, 1600×1200 still, 1280×960 video. Keep routing junction central, 15% clear perimeter, copy outside. | ≤230 KB, 6 s ≤2 MB | Route parallel violet and cyan fiber bundles through a machined switching junction. | Track slightly along the bundle and return while light travels through it. |
| Clinical suite · scribe4me.webp, scribe4me.mp4 | 4:3, 1600×1200 still, 1280×960 video. Keep central 70% in focus, copy outside. | ≤230 KB, 6 s ≤2 MB | Resolve an audio wave into discrete parallel panes of frosted glass. | Dolly in 2% and return. Illuminate successive panes in sync with the wave. |
| Suite detail · voiceehr.webp | 16:9, 1280×720. Central stack with 12% breathing room, no overlay. | ≤160 KB still | Stack translucent blank record sheets with a cyan edge and a fine waveform reflection. | Still only. Optional future shot would hold the camera and cycle the edge light. |
| Systems · engineering-architecture.webp | 16:9, 1920×1080. Keep middle 75% nearly black behind the diagram. | ≤240 KB still | Frame a dark empty stage with faint optical traces running along its edges. | Still only. Optional future shot would use a locked lens and one peripheral pulse. |
| Between career and work · liquid-transition.mp4 | 3:1, 1920×640. A single horizontal sweep across center, no overlay. | 4 s ≤1 MB | Extend a thin refracted violet ribbon edge to edge in darkness. | Locked wide shot. Emerge from black, pass one glint along the ribbon and dissolve into black. Play once, no seeking. |
| Contact · contact-portal.webp, contact-portal.mp4 | 16:9, 1920×1080. Upper right crescent, left 60% and lower half black for copy. | ≤260 KB, 8 s ≤3 MB | Show the upper rim of a monumental dark glass portal grazed by violet light. | Ease in and back, tracing one soft reflection along the rim. |

Validate every encode on mobile and desktop with disabled autoplay, reduced motion, offline/error simulation and tab switching. Keep all human-readable content in HTML. Never include real clinical or internal product data.

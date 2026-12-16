# Full-bleed portfolio verification · 15 December 2026

[Desktop hero](preview-desktop.jpg) · [Mobile poster](preview-mobile.jpg) · [Project background](preview-work.jpg)

## Scope

The starting repository already included the previous redesign, uncommitted code, a downloadable résumé, three tests and all 36 cinematic files. The earlier asset documentation predated those files. The project root was E:\Personal Projects\Portfolio. The configured child directory did not exist. All implementation changes were made at the Git root. No media sources, credentials, Git history or deployment settings were changed.

## Checks

Baseline and final production build, strict type-check, lint and Node tests passed. The final four manifest tests cover missing media, still priority, format fallback and the nine-scene inventory. Run `npm run typecheck`, `npm run lint`, `npm test` and `npm run build`. Production entry JS was 20.03 kB gzip, CSS 6.10 kB gzip and the Motion chunk 5.74 kB gzip, down from 49.15 kB in the first video implementation. React is separately cached. No new dependencies were added.

- Local headless Chrome checked 320, 375, 390, 768, 1024, 1440 and 1920 CSS pixels with no horizontal document overflow, including expanded disclosures. At 320 × 568, scroll down for the actions. The 768 × 1024 portrait composition separates the core from the text.
- The first wide-screen load requested only the hero film. All nine WebMs decoded. Blocking WebM triggered successful MP4 playback for every scene. A play-event monitor recorded at most one playing video during navigation. Shared footage continued through About and Experience, and through Systems and Skills. No videos loaded on the three phone widths.
- Checked global pause across scenes, resume, simulated hidden-page events, simulated Save-Data, reduced motion, denied autoplay, broken poster recovery and the independent hero fallback. No production media conversion occurs.
- Checked keyboard menu dismissal, project and workflow anchors, case expansion, the interactive transcription stages, skills, contact validation, résumé download, scroll progress and reveals. No email was sent. Axe reported zero violations in settled dark and light themes at 320px and 1440px. Browser tooling ran from the ignored local QA installation.

## Lighthouse 13.8

Local production preview in Chrome. The mobile profile uses a poster and the desktop profile loads the actual hero WebM. The mobile median is per metric across the three final runs.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 97 | 100 | 100 | 100 | 543 ms | 0.00016 | 146 ms |
| Mobile 1 | 69 | 100 | 100 | 100 | 2570 ms | 0 | 1666 ms |
| Mobile 2 | 95 | 100 | 100 | 100 | 2497 ms | 0 | 191 ms |
| Mobile 3 | 98 | 100 | 100 | 100 | 2342 ms | 0 | 35 ms |
| Mobile median | 95 | 100 | 100 | 100 | 2497 ms | 0 | 191 ms |

The initial mobile reading of 95 with 2568 ms LCP preceded the bundle reduction and is excluded from this median. The first final mobile run missed the performance and LCP targets. Mobile performance varies, and the median LCP leaves little margin. Recheck main-thread layout work and the hero poster size on physical devices. These are lab measurements. Field INP, sustained FPS, Firefox, Safari and the public deployment were not tested.

## Changed files in this revision

- New playback context in `src/context/playback.ts` and `src/context/PlaybackProvider.tsx`, plus `src/utils/useProgress.ts`.
- Updated `src/App.tsx`, `src/index.css`, `src/data/manifest.ts`, `src/utils/visibility.ts` and `tests/manifest.test.mjs`.
- Updated the TSX and CSS for CinematicMedia, Hero, Navbar, About, Experience, Projects, Systems and Contact under `src/components/`. Updated Skills.tsx and Reveal.tsx. Kept education, professional data, résumé, social icons, mailto handling, Vite configuration and package dependencies.
- Updated README.md, CINEMATIC_REDESIGN.md, ASSET_REQUIREMENTS.md, IMPLEMENTATION_CHECKLIST.md, this report and the local previews.

The supplied hero has a visible sparkle mark. Review source marks and loop seams before release. The overall profile remains four years. The only recorded role retains its 3.5+ year duration without inferred dates. Scribe4me and VoiceEHR share a case study with separate visual chapters. Nothing was pushed or deployed.

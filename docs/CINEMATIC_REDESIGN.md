# Engineering Intelligence

## Full-bleed revision · 15 December 2026

Stage 1 audit found the previous local redesign intact at the Git root, one directory above the configured workspace. Baseline build, type-check, lint and three tests passed after allowing build cache writes at the actual root. All nine supplied scenes have both video formats, a WebP poster and a separate WebP image. The existing implementation plays each intersecting video independently, constrains project media to panels, misses the workspace and uses an obsolete transition stem.

1. Centralize scene settings and playback. Keep existing Vite discovery, preload only the hero still, select one viewport owner and honor visibility, data use and motion preferences.
2. Place semantic content above the supplied footage. Use sticky desktop backdrops, portrait poster crops and the existing Motion primitives. Preserve one shared clinical case across two visual chapters.
3. Check production rendering, interaction, failure paths, playback concurrency, Lighthouse and responsive layouts. Update handoff information and previews.

### Playback implementation

The manifest now resolves nine complete sets including the workspace and liquid transition. Four manifest tests and the standalone type check passed. One provider selects the scene intersecting a band from 46% to 54% of viewport height, retaining the current scene while it still intersects. Visibility, user pause, small portrait layouts, reduced motion, 2G, low memory and data saving can all suspend playback. The first markup validation caught stale closing tags from the former hero control. Removed them before rechecking.

### Storyboard implementation

The full-width backdrop is a sibling of the foreground within each scene. CSS pins it only on larger screens with normal motion. Motion owns local reveals, the career rail and progress indicator. Native CSS view timelines own background drift and type changes. Shared environments cover the biography and role, then engineering and skills. Project links use regular fragments. Three cases use four shots, with the clinical suite retaining its combined attribution. The liquid film plays once behind the project index. A global navigation control pauses all backgrounds. The original conditional Three.js fallback runs only if the hero has no supplied media.

### Browser review

Type-check, lint, four manifest tests and a production build passed. Chrome decoded all nine WebMs, requested only the hero video initially and never showed more than one playing video. The navigation switch paused playback even across a chapter change. At 768 × 1024 the original full-height crop placed the core behind the headline. Move the portrait tablet composition above the text, keep the 16:9 desktop framing below the navigation bar, and strengthen the scrim across bright waveforms. Narrow layouts up to 760px use posters.

### Final checks

The 768px portrait check now keeps typography clear of the core. Chrome also decoded all nine MP4 alternatives with WebM requests blocked. A simulated visibility change paused playback and resumed the same source. Forced poster errors selected the image and then the filament fallback. A simulated autoplay denial retained the still, and a data-saving connection suppressed all videos. A theme change briefly reduced contrast on a workflow button. Removed foreground color interpolation across themes and kept border and underline transitions. See [verification](VERIFICATION.md) for measurements.

### Performance follow-up

Initial mobile Lighthouse measured 2.57 s LCP. Keep Motion's useInView and useScroll hooks, but let CSS handle the one-shot reveal and progress transforms. Subscribe to scroll values outside React rendering, clean up on unmount and skip entrance effects in reduced motion. This removes the full motion element renderer from the initial path.

### Delivery

All four checks passed after the final performance change. The compressed Motion chunk dropped to 5.74 kB. Final local desktop Lighthouse performance was 97. Three mobile performance readings were 69, 95 and 98 with median LCP of 2497 ms. The first mobile run had elevated blocking time and missed the target. See [the full report](VERIFICATION.md) and [release checklist](IMPLEMENTATION_CHECKLIST.md).

## Original audit before implementation

The clean working tree contains a static React 19 application. Vite 8 applies the React compiler via Babel and separates React, Motion, Three and Fiber/Drei. TypeScript 6 uses project references, no emit and unused checks. Make strictness explicit in both configs. The baseline `npm run build` (including tsc -b) and `npm run lint` passed. No test script or suite exists. Baseline compressed JS chunks include 61 kB React, 52 kB Motion, 188 kB Three and 56 kB Fiber/Drei. The last two warrant keeping off the critical path.

- main.tsx mounts StrictMode and ThemeProvider. App provides MotionConfig, the skip link, fixed navigation, seven content sections, dividers and footer. The HTML prepaint script can select light while the provider defaults to dark. Preserve explicit choices and align both to dark for first visits.
- Navbar intercepts anchors, forces smooth scrolling and tracks sections via IntersectionObserver. Preserve section IDs, restore URL fragments and add keyboard dismissal. The mobile menu and theme button must remain usable at 320px.
- Hero has typing timers, metric cards, scroll transforms and a lazy Canvas with context detection, a boundary and a CSS orb. The WebGL probe runs even on mobile. AmbientBackground adds fixed blurred layers, TiltCard updates CSS on pointer movement and SectionDivider adds scroll observers. Retire these decorative layers when their consumers move to the new treatments.
- About repeats data as JSON. Experience and Projects repeat a glass card pattern. Skills assumes five groups, with per-card springs. Replace repeated containers with editorial text, a career rail, sticky illustrations and native disclosures. Retain project links, actual highlights, education, footer navigation and social icons.
- Contact validates a mailto draft and copies contact values. Handle clipboard denial, clean up timers and keep the draft available. There is no server submission.
- portfolioData.ts includes one S10 Healthcare Solutions Pvt Ltd role (3.5+ years, no dates), three cases including the combined Scribe4me & VoiceEHR suite, Python and a 2020 B.E. Use the supplied four years for the overall profile. Do not infer employment dates or split suite contributions. The only public asset is the favicon. No résumé, preview, footage, sitemap or crawler file exists. The README references absent previews and obsolete visuals.

## Delivery sequence

1. Define the asset contract and acceptance checklist. Keep React, Vite, the existing data module and per-section CSS. Use local Latin font files, fluid display type, obsidian and platinum surfaces, violet actions and an ice-blue signal accent.
2. Build a reusable visibility-aware media layer. Resolve only present files at build time. Start with a deterministic luminous filament core, add depth through deferred 3D on capable desktops and keep a static alternative. Give headings and actions independent space. Test a production build and lint.
3. Recompose the biography, career and case studies from existing data. Pair each case with independent art, a problem, the approach and a native disclosure. Use sticky media only where tall screens allow it. Add an interactive, explicitly illustrative voice pipeline. Group the skills, compact education, and finish with the existing contact workflow.
4. Supply a printable résumé from verified facts, update metadata, generate a social preview and keep the favicon. Audit links and theme persistence. Verify the final build and document measurements and gaps.

## Motion ownership

Use Framer Motion for entrances, viewport reveals and scroll progress. CSS handles sticky positioning, focus, hover and light transitions. Three/Fiber/Drei own the optional depth layer only. A deferred GSAP module coordinates one-time label and masked heading reveals on desktop. It skips headings already in view, and pausing playback reverts unfinished timelines. Native scrolling, CSS and Motion handle sticky scenes, overlapping film edges and timeline progress. Stop work outside the viewport, cap pixel density and release listeners and observers. Reduced motion bypasses video, 3D, pinning and animated transforms.

## Acceptance

Check build, lint, explicit strict type-check, production browser behavior, missing assets, fragment links, keyboard focus, disclosure controls, download, form errors, both themes and motion preferences. Inspect 320, 375, 390, tablet, laptop, 1440 and larger widths. Target Lighthouse 90 performance and 95 for accessibility, SEO and best practices. Target LCP <2.5 s, CLS <0.1, INP <200 ms and smooth frame pacing. Recheck once final media is encoded. No push or deployment.

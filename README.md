# Ashok S • Engineering Intelligence

A full stack engineering portfolio about voice AI, healthcare software and cloud telephony. The site uses React 19, strict TypeScript, Vite, Framer Motion and nine full-bleed film backgrounds. The site activates one scene at a time. A navigation control pauses playback across sections, and screens up to 760px use still compositions.

[Live portfolio](https://ashok-portfolio-sand.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/ashok-ai-fullstack-developer) · [GitHub](https://github.com/AshokSoftDev)

![Desktop preview of the locally built redesign](docs/preview-desktop.jpg)

[Mobile preview](docs/preview-mobile.jpg) · [Implementation notes](docs/CINEMATIC_REDESIGN.md) · [Checklist](docs/IMPLEMENTATION_CHECKLIST.md) · [Verification](docs/VERIFICATION.md) · [Art direction and media specifications](docs/ASSET_REQUIREMENTS.md)

## Run locally

Use Node 22.18+ or a newer supported release with native TypeScript stripping for the manifest tests. The local verification used Node 26.7 and npm 11.6.

```sh
npm ci
npm run dev
```

## Check and preview

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm run preview
```

The production bundle is in `dist/`. The site needs no backend or credentials. The form opens a draft through the visitor’s default email app.

## Maintain the portfolio

- Edit personal details, experience, project facts, workflow stages, skills and education in `src/data/portfolioData.ts`. Keep the résumé PDF and metadata in sync when facts change.
- Edit design tokens, typography and shared controls in `src/index.css`. Section-specific styles live beside the components.
- Change scenes in `src/data/manifest.ts`. Vite scans the three public media directories at startup and builds a manifest from the files on disk. Restart the development server or run a new build after adding assets.
- Keep the two responsive filament WebPs available for the hero fallback. The optional 3D layer loads on eligible desktop browsers when the cinematic hero has no supplied media.
- Use the theme button to switch between dark and light. The site remembers explicit choices in `portfolio-theme`.

## Selected work

| Project | Engineering focus |
| --- | --- |
| [Primetalk AI](https://primetalk.ai) | Tenant isolation, AI receptionists, calling, document processing and secure messaging |
| PrimeVoice | Extension provisioning, multi-carrier routing and Hosted SMS porting |
| Scribe4me & VoiceEHR | Browser recording, speech recognition and structured clinical notes |

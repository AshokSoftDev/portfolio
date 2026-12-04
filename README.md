<div align="center">

# Ashok S — Full Stack & AI Voice Systems Developer Portfolio

**Architecting multi-tenant web platforms, cloud telephony (WebRTC, SIP, PSTN), and real-time conversational AI voice pipelines on HIPAA-compliant AWS infrastructure.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-ashok--portfolio--sand.vercel.app-06B6D4?style=for-the-badge&logo=vercel&logoColor=white)](https://ashok-portfolio-sand.vercel.app/)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Ashok_S-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ashok-ai-fullstack-developer)
[![GitHub](https://img.shields.io/badge/GitHub-AshokSoftDev-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/AshokSoftDev)

![React 19](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript 6](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite 8](https://img.shields.io/badge/Vite-8.2-646CFF?style=flat-square&logo=vite&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?style=flat-square&logo=threedotjs&logoColor=white)
![React Three Fiber](https://img.shields.io/badge/React_Three_Fiber-v9-4F46E5?style=flat-square)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-14.14-0055FF?style=flat-square&logo=framer&logoColor=white)
![Lucide Icons](https://img.shields.io/badge/Lucide_React-1.85-F97316?style=flat-square)

</div>

---

## Preview

> Add screenshots of your live deployment to `docs/preview-dark.png` and `docs/preview-light.png` to display them side-by-side below.

| Dark Mode (`#070B14`) | Light Mode (`#F4F7FB`) |
| :---: | :---: |
| ![Dark Mode Preview](docs/preview-dark.png) | ![Light Mode Preview](docs/preview-light.png) |

---

## Key Highlights

- **Interactive Lazy-Loaded 3D Hero:** Built with `@react-three/fiber`, `@react-three/drei`, and `three` (`HeroScene3D.tsx`), featuring a mouse-reactive geometric core, wireframe mesh, orbital rings, and orbiting particle cloud that dynamically adapts colors and lighting between Dark and Light themes. Automatically falls back to a lightweight 60fps CSS/SVG orb on mobile (`< 768px`), reduced-motion preferences, or WebGL errors (`SceneErrorBoundary.tsx`).
- **Glassmorphism UI & Ambient Aurora Backdrop:** Translucent frosted glass surfaces (`backdrop-filter: blur(16px)`), subtle inner edge highlights, layered shadows, and a GPU-animated mesh gradient with multi-layer scroll parallax (`AmbientBackground.tsx` and `SectionDivider.tsx`).
- **3D Tilt Depth & Cursor Sheen:** Experience and Featured Project cards use `TiltCard.tsx` for smooth cursor-reactive 3D perspective tilt and dynamic radial sheen (disabled cleanly on touch devices).
- **Dark & Light Theme Toggle:** Persists preference to `localStorage` (`portfolio-theme`), honors OS `prefers-color-scheme` on first load, updates `<meta name="theme-color">`, and prevents flash of unstyled content via an inline pre-paint script in `index.html`.
- **Apple-Style Scroll-Linked Technical Stack:** Each Technical Stack card (`Skills.tsx`) uses Framer Motion `useScroll`, `useSpring`, and `useTransform` for continuous scrubbed zoom-in/zoom-out (`scale`, `opacity`, `y`, `rotateX`), staggered row depth, and a readable center-viewport plateau.
- **Performance & Accessibility:** Animates GPU-friendly properties (`transform` and `opacity`), wraps the app in `<MotionConfig reducedMotion="user">`, splits `three-core`, `r3f-drei`, and `motion-vendor` chunks via `vite.config.ts`, and includes skip-navigation and WCAG AA light/dark contrast tokens.
- **Centralized Content Layer:** All portfolio data is strongly typed and stored in `src/data/portfolioData.ts` for fast updates without touching UI components.

---

## Featured Projects Overview

| Project | Domain / Focus | Core Architecture & Impact |
| :--- | :--- | :--- |
| **[Primetalk AI](https://primetalk.ai)** | Multi-Tenant AI Front-Office & Cloud Telephony | Isolated DB-per-tenant architecture, autonomous AI voice receptionists, WebRTC/SIP calling, LLM-powered fax/document workflows, secure team chat, video meetings, and Prime Call Center (PCC). |
| **PrimeVoice** | Multi-Provider Cloud Telephony Control Plane | Manages extension-based users, multi-carrier SIP/PSTN inventory across Twilio and Telnyx, and end-to-end Hosted SMS number porting workflows. |
| **Scribe4me & VoiceEHR** | Real-Time Medical Scribe & Clinical Transcription | Browser audio capture via `MediaRecorder` (`WebM/Opus`) chunking, adaptive silence detection, EHR appointment sync, FFmpeg normalization, and Deepgram/AssemblyAI + LLM transcription pipelines. |

---

## Tech Stack Used in This Site

Pulled directly from `package.json`:

- **Core:** `react` (`^19.2.8`), `react-dom` (`^19.2.8`), `typescript` (`~6.0.2`)
- **Build & Tooling:** `vite` (`^8.2.2`), `@vitejs/plugin-react` (`^6.1.0`), `babel-plugin-react-compiler` (`^1.0.0`), `@rolldown/plugin-babel` (`^0.2.3`)
- **3D Graphics:** `three` (`^0.187.0`), `@types/three` (`^0.187.0`), `@react-three/fiber` (`^9.8.2`), `@react-three/drei` (`^10.7.9`)
- **Animation & Scroll Motion:** `framer-motion` (`^14.14.0`)
- **Icons:** `lucide-react` (`^1.85.0`) plus custom SVG brand icons (`SocialIcons.tsx`)
- **Linting:** `eslint` (`^10.9.0`), `typescript-eslint` (`^8.67.0`), `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`

---

## Project Structure

```text
portfolio/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── About.css / About.tsx
│   │   ├── AmbientBackground.css / AmbientBackground.tsx
│   │   ├── Contact.css / Contact.tsx
│   │   ├── Education.css / Education.tsx
│   │   ├── Experience.css / Experience.tsx
│   │   ├── Footer.css / Footer.tsx
│   │   ├── Hero.css / Hero.tsx
│   │   ├── HeroScene3D.tsx
│   │   ├── Navbar.css / Navbar.tsx
│   │   ├── Projects.css / Projects.tsx
│   │   ├── SceneErrorBoundary.tsx
│   │   ├── SectionDivider.css / SectionDivider.tsx
│   │   ├── Skills.css / Skills.tsx
│   │   ├── SocialIcons.tsx
│   │   └── TiltCard.css / TiltCard.tsx
│   ├── context/
│   │   ├── ThemeContext.ts
│   │   ├── ThemeProvider.tsx
│   │   └── useTheme.ts
│   ├── data/
│   │   └── portfolioData.ts
│   ├── utils/
│   │   ├── motion.ts
│   │   └── webgl.ts
│   ├── App.css / App.tsx
│   ├── index.css
│   └── main.tsx
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
└── vite.config.ts
```

---

## Getting Started (Local Development)

```bash
# 1. Clone the repository
git clone https://github.com/AshokSoftDev/portfolio.git
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the Vite development server
npm run dev

# 4. Run TypeScript check + production build
npm run build

# 5. Lint and preview the production build locally
npm run lint
npm run preview
```

---

## Customization Guide

- **Update Portfolio Content:** Edit `src/data/portfolioData.ts` to change `personalInfo`, `heroStats`, `aboutPillars`, `developerBlueprint`, `experiences`, `featuredProjects`, `skillCategories`, or `education`.
- **Adjust Theme Colors & Glass Tokens:** Modify the `[data-theme="light"]` and `[data-theme="dark"]` CSS custom properties in `src/index.css`.
- **Tune Scroll Zoom Behavior:** Adjust `SKILL_SCROLL_OFFSET`, `SKILL_SPRING_CONFIG`, or the `scale`/`opacity`/`y`/`rotateX` transform ranges in `src/components/Skills.tsx`.
- **Customize 3D Hero Palette:** Edit `THEME_PALETTES` in `src/components/HeroScene3D.tsx`.

---

## Deployment & Contact

This site builds to a static production bundle (`dist/`) via `npm run build` (`tsc -b && vite build`) and is deployed on **Vercel** with zero custom server dependencies.

- **Live Portfolio:** [https://ashok-portfolio-sand.vercel.app/](https://ashok-portfolio-sand.vercel.app/)
- **LinkedIn:** [https://www.linkedin.com/in/ashok-ai-fullstack-developer](https://www.linkedin.com/in/ashok-ai-fullstack-developer)
- **GitHub:** [https://github.com/AshokSoftDev](https://github.com/AshokSoftDev)
- **Location:** Chennai, Tamil Nadu, India

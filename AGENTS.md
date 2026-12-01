# AGENTS.md

Project instructions for AI coding agents working in this repository.

## Rules

1. **Lint after every code change.** Run `bun run lint` once your edits are done and fix anything it reports before considering the task finished.

2. **Render the video with `bun run render`.** This is a React Remotion video project. Rendering writes the output video to `./out`.

3. **Do not touch `node_modules/`.** Never read or write files inside `node_modules/` unless it is strictly necessary (e.g. diagnosing a dependency or build failure that cannot be understood any other way).

## Notes

- Remotion entry point: `src/App.tsx`; compositions are registered in `src/components/remotion/Root.tsx` (current composition: `JetaArsip`, 1920x1080, 30fps, 1650 frames / 55s). Scene components live in `src/components/remotion/scenes/`, shared pieces in `src/components/remotion/shared/`, and timings in `src/components/remotion/timeline.ts`.
- `bun run render` runs `remotion render src/App.tsx JetaArsip out/jeta-arsip.mp4`.
- Use `bun run studio` to preview compositions in Remotion Studio.
- Tailwind v4 + Shadcn UI are enabled in Remotion through `@remotion/tailwind-v4` (see `remotion.config.ts`). The entry imports `src/assets/css/shadcn.css` for the Shadcn tokens and `src/components/remotion/theme.css` for the Remotion-scoped theme plus reset (CSS transitions/animations are disabled inside the video). The video chrome uses Shadcn dark tokens; app examples (headers, forms, mockups) are wrapped in `.app-light` so they keep the screenshots' light look and stand out against the dark backdrop.
- The app screenshots in `src/assets/screenshot/` are the visual source of truth: light theme, royal blue primary (`#1447e6`), Banyumas emblem, and the exact guest book/survey copy and options. Keep the video aligned with them.
- Follow `PRD.md` for the storyboard and design constraints. All motion must be frame-driven with `useCurrentFrame()`, `interpolate()`, and `spring()`.
- Voice over exists: `public/audio/vo-1.mp3` … `vo-5.mp3` (Indonesian female, Edge TTS `id-ID-GadisNeural`), wired per scene in `src/components/remotion/JetaArsip.tsx`. A quiet synthesized ambient bed lives at `public/audio/bgm.mp3` (royalty-free, generated in-house) and is mixed globally under the VO at `volume={0.09}`.
- The Banyumas emblem is `public/images/logo-banyumas.png` (downscaled from Wikimedia Commons) and is rendered through `shared/Brand.tsx`.

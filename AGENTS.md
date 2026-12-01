# AGENTS.md

Project instructions for AI coding agents working in this repository.

## Rules

1. **Lint after every code change.** Run `bun run lint` once your edits are done and fix anything it reports before considering the task finished.

2. **Render the video with `bun run render`.** This is a React Remotion video project. Rendering writes the output video to `./out`.

3. **Do not touch `node_modules/`.** Never read or write files inside `node_modules/` unless it is strictly necessary (e.g. diagnosing a dependency or build failure that cannot be understood any other way).

## Notes

- Remotion entry point: `src/App.tsx`; compositions are registered in `src/components/remotion/Root.tsx` (current composition: `JetaArsip`). Scene components live in `src/components/remotion/`.
- `bun run render` runs `remotion render src/App.tsx JetaArsip out/jeta-arsip.mp4`.
- Use `bun run studio` to preview compositions in Remotion Studio.
- Remotion styling uses the Shadcn dark tokens declared in `src/components/remotion/theme.css`; keep new scenes consistent with them.

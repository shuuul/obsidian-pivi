# Rolldown build

Follow the [root instructions](../AGENTS.md) for repository-wide commands and release rules. See the [scripts guide](../scripts/AGENTS.md) for build entry points.

- Keep bundle options and transforms in [`create-build-options.mjs`](create-build-options.mjs). Production builds and bundle analysis both consume these options. Keep vault deployment in the `rolldown.config.mjs` wrapper so analysis can generate metadata without deploying artifacts.
- Emit a single CommonJS `main.js` from `src/main.ts`. Keep Obsidian, Electron, and the editor dependencies listed in [`externals.mjs`](externals.mjs) external. Bundle React and ReactDOM because Obsidian exposes no stable React runtime for plugins.
- Keep the standalone Skills CLI as a separate embedded payload. Preserve the platform-independent gzip header so equivalent builds produce the same payload across platforms.
- When changing a Pi shim, preserve the narrowed session entry point that keeps the upstream CLI and TUI out of the plugin bundle. Pair changes to the dynamic Node import rewriter with a regression case in [`buildCompatibility.test.ts`](../tests/unit/scripts/buildCompatibility.test.ts).
- Deployment copies only `main.js`, `manifest.json`, and `styles.css` into the configured vault's plugin folder. Preserve `data.json` when pruning stale artifacts.
- Verify bundler changes with `npm run test -- tests/unit/scripts/buildCompatibility.test.ts`, `npm run build`, and `npm run check:bundle-size`. The build deploys to a valid configured `OBSIDIAN_VAULT`.

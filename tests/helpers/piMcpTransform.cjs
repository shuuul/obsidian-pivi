'use strict';

const tsJest = require('ts-jest').default;

// pi-mcp ships ESM-only JS that uses `createRequire(import.meta.url)` in
// dist/oauth/callback.js. TypeScript's CommonJS emit leaves `import.meta.url`
// untouched, which causes Jest's CJS VM to reject the module as ESM. Rewrite
// `import.meta.url` to a CJS-equivalent file URL before delegating to ts-jest.
const tsJestTransformer = tsJest.createTransformer({
  tsconfig: {
    allowJs: true,
    isolatedModules: true,
    module: 'CommonJS',
    target: 'ES2022',
    esModuleInterop: true,
  },
});

module.exports = {
  getCacheKey(sourceText, sourcePath, options) {
    return tsJestTransformer.getCacheKey(sourceText, sourcePath, options);
  },
  process(sourceText, sourcePath, options) {
    const rewritten = sourceText.includes('import.meta.url')
      ? sourceText.replaceAll(
          'import.meta.url',
          'require("node:url").pathToFileURL(__filename).href',
        )
      : sourceText;
    return tsJestTransformer.process(rewritten, sourcePath, options);
  },
};

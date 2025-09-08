// eslint-disable-next-line @typescript-eslint/no-require-imports
const path = require("path");

// For configuring lint-staged with next lint
// https://nextjs.org/docs/pages/building-your-application/configuring/eslint#lint-staged
const buildEslintCommand = (filenames) =>
  `next lint --fix --file ${filenames
    .map((f) => path.relative(process.cwd(), f))
    .join(" --file ")}`;

module.exports = {
  "*.{js,ts,tsx,scss}": ["npm run format", buildEslintCommand]
};

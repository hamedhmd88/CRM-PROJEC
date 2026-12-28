// The repository's TypeScript compiler checks plugin TypeScript. This config
// covers the local JavaScript build and validation scripts without extra packages.
module.exports = [
  { ignores: [".build/**", "code.js", "node_modules/**"] },
  { files: ["**/*.cjs", "eslint.config.js"], languageOptions: { sourceType: "commonjs" },
    rules: { "no-debugger": "error", "no-unreachable": "error" } }
];

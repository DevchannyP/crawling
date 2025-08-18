module.exports = {
  root: true,
  extends: ["next/core-web-vitals"],
  settings: { "import/resolver": { typescript: { project: "./tsconfig.json" } } }
};
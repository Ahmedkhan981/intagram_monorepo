import { nextJsConfig } from "@repo/eslint-config/next-js";
import reactHooks from 'eslint-plugin-react-hooks';
import pluginQuery from '@tanstack/eslint-plugin-query';

/** @type {import("eslint").Linter.Config[]} */
export default [
  ...nextJsConfig,

  ...pluginQuery.configs["flat/recommended"],

  {
    plugins: {
      "react-hooks": reactHooks,
    },
    rules: {
      "@tanstack/query/exhaustive-deps": "error",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
];
// eslint.config.mjs
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import eslintPluginImport from "eslint-plugin-import";
import eslintPluginPrettier from "eslint-plugin-prettier";
import eslintPluginSecurity from "eslint-plugin-security";
import eslintPluginNode from "eslint-plugin-node";

export default tseslint.config(
  // 1. Global ignores
  {
    ignores: [
      "node_modules/**",
      "dist/**",
      "build/**",
      "coverage/**",
      ".eslintcache"
    ]
  },

  // 2. JS/TS files
  
  {
    files: ["**/*.{ts,cts,mts}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true, tsconfigRootDir: import.meta.dirname,
        ecmaVersion: "latest",
        sourceType: "module"
      },
      globals: { ...globals.node, ...globals.builtin },
    },
    plugins: {
      "@typescript-eslint": tseslint.plugin,
      import: eslintPluginImport,
      prettier: eslintPluginPrettier,
      security: eslintPluginSecurity,
    },
    rules: {
      
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }
      ],
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/consistent-type-imports": [
        "error",
        { prefer: "type-imports", fixStyle: "inline-type-imports" }
      ],
      "prettier/prettier": ["error", {}, { usePrettierrc: true }],
    },
  },

  // 3. Test files
  {
    files: ["**/*.test.{js,cjs,mjs,ts}", "**/*.spec.{js,cjs,mjs,ts}"],
    languageOptions: {
      globals: { ...globals.node, ...globals.jest }
    },
    rules: {
      "no-console": "off",
      "no-unused-vars": "off",
      "security/detect-object-injection": "off"
    }
  },

  // 4. Framework-specific rules
  
  {
    files: ["src/**/*.ts"],
    rules: {
      "no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }
      ],
      "@typescript-eslint/no-misused-promises": "error",
      "security/detect-object-injection": "warn"
    }
  }
);

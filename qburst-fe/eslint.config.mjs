import { dirname } from "path";
import { fileURLToPath } from "url";
import simpleImportSort from "eslint-plugin-simple-import-sort";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  {
    plugins: {
      "simple-import-sort": simpleImportSort
    },
    rules: {
      "simple-import-sort/imports": [
        "error",
        {
          groups: [
            [
              // Packages. `react` related packages come first.
              "^react",
              "^@?\\w",
              // Internal packages.
              "^(components|modules|utils)(/.*|$)",
              // Side effect imports.
              "^\\u0000",
              // Parent imports. Put `..` last.
              "^\\.\\.(?!/?$)",
              "^\\.\\./?$",
              // Other relative imports. Put same-folder imports and `.` last.
              "^\\./(?=.*/)(?!/?$)",
              "^\\.(?!/?$)",
              "^\\./?$"
            ],
            [
              // Style imports.
              "^.+\\.s?css$"
            ]
          ]
        }
      ],
      "simple-import-sort/exports": 2,
      quotes: [
        "error",
        "double",
        { allowTemplateLiterals: true, avoidEscape: true }
      ],
      "arrow-parens": 0,
      "func-style": 0,
      "no-undef": 0,
      "prefer-destructuring": 0,
      "lines-between-class-members": 0,
      "func-names": 0,
      "comma-dangle": 0,
      "spaced-comment": 0,
      "no-console": 1,
      "no-new": 0,
      "no-param-reassign": 0,
      "linebreak-style": 0,
      "class-methods-use-this": 0,
      camelcase: 0,
      "object-shorthand": 0,
      "no-underscore-dangle": 0,
      "no-else-return": 0,
      "no-restricted-globals": 0,
      "no-shadow": 0,
      "no-use-before-define": 0,
      "prefer-promise-reject-errors": 0,
      "prefer-object-spread": 0,
      "import/named": 0,
      "import/no-dynamic-require": 0,
      "import/no-useless-path-segments": 0,
      "import/no-extraneous-dependencies": 0,
      "import/no-unresolved": 0,
      "import/extensions": 0,
      "import/prefer-default-export": 0,
      "react/no-children-prop": 0,
      "react/sort-comp": 0,
      "react/forbid-prop-types": 0,
      "react/button-has-type": 0,
      "react/no-unused-prop-types": 0,
      "react/jsx-filename-extension": 0,
      "react/prefer-stateless-function": 0,
      "react/require-default-props": 0,
      "react/no-unused-state": 1,
      "react/default-props-match-prop-types": 0,
      "react/jsx-wrap-multilines": 0,
      "react/destructuring-assignment": 0,
      "react/no-access-state-in-setstate": 0,
      "react/jsx-curly-brace-presence": 0,
      "react/jsx-props-no-spreading": 0,
      "react/state-in-constructor": 0,
      "react/jsx-fragments": 0,
      "react/static-property-placement": 0,
      "react/function-component-definition": 0,
      "react/jsx-no-useless-fragment": 0,
      "react/prop-types": 0,
      "react/jsx-no-bind": 0,
      "jsx-a11y/label-has-for": 0,
      "jsx-a11y/anchor-is-valid": 0,
      "jsx-a11y/no-static-element-interactions": 0,
      "jsx-a11y/click-events-have-key-events": 0,
      "@typescript-eslint/no-shadow": ["error"],
      "@typescript-eslint/no-unused-vars": [
        "error",
        { ignoreRestSiblings: true }
      ],
      "@typescript-eslint/no-use-before-define": ["error"],
      "no-unused-vars": 0,
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "default-param-last": 0,
      "no-plusplus": 0,
      "eol-last": ["error", "always"],
    }
  }
];

export default eslintConfig;

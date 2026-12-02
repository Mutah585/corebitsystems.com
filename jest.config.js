/** @type {import('jest').Config} */
const createJestConfig = require("next/jest")({ dir: "./" });

module.exports = createJestConfig({
  testEnvironment: "jsdom",

  rootDir: "./",

  testMatch: ["**/?(*.)+(test).[tj]s?(x)"],

  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "\\.(css|scss|sass)$": "identity-obj-proxy"
  },

  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"]
});

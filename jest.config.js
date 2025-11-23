/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "jsdom",

  rootDir: "./",

  testMatch: ["**/?(*.)+(test).[tj]s?(x)"],

  // 🔥 Babel единственный трансформер (NO ts-jest)
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
  },

  // Разрешаем ESM в node_modules (Next 15 + React 19 всё ESM)
  transformIgnorePatterns: [
    "/node_modules/(?!@testing-library|react|react-dom)"
  ],

  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
    "\\.(css|scss|sass)$": "identity-obj-proxy"
  },

  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],

  moduleFileExtensions: ["ts", "tsx", "js", "jsx", "json"]
};

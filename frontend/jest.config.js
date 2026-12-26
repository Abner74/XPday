// jest.config.js

export default {
  // Preset para React (inclui transformações JSX e suporte a componentes)
  preset: null,

  // Ambiente de teste: jsdom simula o navegador para testes de componentes
  testEnvironment: "jsdom",

  // Arquivos de setup: executa antes de cada teste (configura @testing-library/react)
  setupFilesAfterEnv: ["<rootDir>/src/tests/setup.js"], // Criaremos isso em breve

  // Transformações: converte JSX/TSX em JS para Jest entender
  transform: {
    "^.+\\.(js|jsx)$": "babel-jest", // Usa Babel para transformar
  },

  // Módulos: resolve imports de node_modules e arquivos locais
  moduleNameMapping: {
    "^@/(.*)$": "<rootDir>/src/$1", // Alias opcional para imports limpos (ex.: import from '@/components')
  },

  // Cobertura: gera relatórios de cobertura de testes (>80% no roadmap)
  collectCoverageFrom: [
    "src/**/*.{js,jsx,ts,tsx}",
    "!src/main.jsx", // Exclui arquivos não essenciais
    "!src/tests/**",
  ],
  coverageDirectory: "coverage",

  // Ignora arquivos: não testa node_modules ou builds
  testPathIgnorePatterns: ["/node_modules/", "/dist/"],

  // Extensões: reconhece .js, .jsx, etc.
  moduleFileExtensions: ["js", "jsx", "ts", "tsx", "json"],

  moduleNameMapper: {
    "^react$": "react", // Força resolução
  },
};

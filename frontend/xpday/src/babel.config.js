module.exports = {
  presets: [
    "@babel/preset-env", // Para JS moderno
    ["@babel/preset-react", { runtime: "automatic" }], // Para JSX, com runtime automático (compatível com React 17+)
  ],
};

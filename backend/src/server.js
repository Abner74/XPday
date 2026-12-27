// Inicializa o servidor Express

import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import startHighlightCron from "./cron/highlightJob.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    startHighlightCron(); // ativa job diário
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error("❌ Erro fatal ao inicializar o servidor:", error.message);
    process.exit(1);
  }
};

if (process.env.NODE_ENV !== "test") {
  startServer();
}

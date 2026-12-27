// Inicializa o servidor Express

import dotenv from "dotenv";
import app from "./app.js";
import connectDB from "./config/db.js";
import startHighlightCron from "./cron/highlightJob.js";

dotenv.config();
connectDB();
startHighlightCron(); // ativa job diário

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "test") {
  // se não for test
  app.listen(PORT, () => {
    console.log(`🚀 Servidor rodando na porta ${PORT}`);
  });
}

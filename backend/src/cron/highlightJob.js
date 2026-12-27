// Tarefa agendada para destacar profissional do dia
import cron from "node-cron";
import { createHighlightNews } from "../services/newsService.js";
import { runDailyHighlight } from "../controllers/highlightController.js";

cron.schedule("0 0 * * *", async () => {
  console.log("⏳ Executando HighlightJob (Profissional do dia)...");
  await runDailyHighlight();
});

/**
 * Agendamento do job de destaque:
 * - padrão: todo dia às 09:00 (server time)
 * - você pode chamar `startHighlightCron()` no server.js para ativar
 */

export const startHighlightCron = () => {
  // Cron: minuto hora dia-mês mês dia-semana
  // Excuta as 09:00 todos os dias
  cron.schedule(
    "0 9 * * *",
    async () => {
      try {
        console.log("[highlightJob] Rodando job de destaque diário...");
        const news = await createHighlightNews("daily"); // 'daily' ou 'weekly' etc
        console.log("[highlightJob] Notícia criada:", news?._id || "nenhuma");
      } catch (err) {
        console.error("[highlightJob] Erro no job de destaque:", err);
      }
    },
    {
      timezone: process.env.CRONTZ || "America/Sao_Paulo",
    }
  );
};

export default startHighlightCron;

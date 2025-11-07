// Lógica automática de notícias e destaques
// src/services/newsService.js
import Task from "../models/Task.js";
import News from "../models/News.js";
import User from "../models/User.js";
import dayjs from "../config/dayjs.js";

/**
 * findTopProfessional:
 * - period: 'daily' | 'weekly' | 'monthly'
 * - calcula o profissional com mais tarefas concluídas e melhor taxa
 */
export const findTopProfessional = async (period = "daily") => {
  const now = dayjs();
  let start;

  if (period === "daily") start = now.startOf("day").toDate();
  else if (period === "weekly") start = now.startOf("week").toDate();
  else if (period === "monthly") start = now.startOf("month").toDate();
  else start = now.startOf("day").toDate();

  // aggregation: tasks concluídas por assignedTo
  const agg = await Task.aggregate([
    { $match: { status: "concluída", updatedAt: { $gte: start } } },
    {
      $group: {
        _id: "$assignedTo",
        completedCount: { $sum: 1 },
      },
    },
    { $sort: { completedCount: -1 } },
    { $limit: 5 },
  ]);

  if (!agg || agg.length === 0) return null;

  // do top results, buscar detalhes de usuário e escolher melhor por critérios
  const candidates = await User.find({
    _id: { $in: agg.map((a) => a._id) },
  }).select("name avatar email role");
  // escolher primeiro que seja profissional
  const top =
    candidates.find((c) => c && c.role === "profissional") || candidates[0];
  if (!top) return null;

  // Encontrar completedCount do top
  const completedCount =
    agg.find((a) => a._id.toString() === top._id.toString())?.completedCount ||
    0;

  return { user: top, completedCount };
};

/**
 * createHighlightNews: cria e salva uma notícia automática destacando o profissional
 */
export const createHighlightNews = async (period = "daily") => {
  try {
    const top = await findTopProfessional(period);
    if (!top) {
      console.log("[newsService] Nenhum profissional elegível para destaque.");
      return null;
    }

    const title = `Destaque ${period === "daily" ? "do dia" : period}`;
    const content = `${top.user.name} concluiu ${top.completedCount} tarefas ${
      period === "daily" ? "hoje" : `no período (${period})`
    } e foi selecionado como destaque! Parabéns!`;

    const news = await News.create({
      title,
      content,
      highlightUser: top.user._id,
      createdBy: top.user._id, // ou um user admin/plataforma: pode ser ajustado
    });

    return news;
  } catch (err) {
    console.error("[newsService] Erro ao criar destaque:", err);
    throw err;
  }
};

/**
 * publishNewCompany: cria notícia quando uma empresa ativa assinatura
 */
export const publishNewCompany = async ({ companyUserId, companyName }) => {
  try {
    const title = `Nova empresa parceira: ${companyName}`;
    const content = `A XPDay dá boas-vindas à nova parceira ${companyName}. Obrigado por confiar em nossa plataforma.`;
    const news = await News.create({
      title,
      content,
      createdBy: companyUserId,
    });
    return news;
  } catch (err) {
    console.error("[newsService] publishNewCompany erro:", err);
    throw err;
  }
};

export default {
  findTopProfessional,
  createHighlightNews,
  publishNewCompany,
};

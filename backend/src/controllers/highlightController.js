import User from "../models/User.js";
import HighlightJob from "../models/HighlightJob.js";
import { sendNotification } from "../controllers/notificationController.js";
import dayjs from "../config/dayjs.js";

// --- Escolhe aleatóriamente e salva
export const runDailyHighlight = async (
  reason = "Profissional escollhido automaticamente"
) => {
  try {
    const professionals = await User.find({ role: "profissional" });

    if (!professionals.length) {
      console.log("⚠ Nenhum profissional encontrado para destaque diário.");
      return null;
    }

    // Seleciona aleatóriamente
    const random =
      professionals[Math.floor(Math.random() * professionals.length)];
    const today = dayjs().format("YYYY-MM-DD");

    // evita duplicar destaque para o mesmo dia
    const existing = await HighlightJob.findOne({ date: today });
    if (existing) return existing;

    const highlight = await HighlightJob.create({
      user: random._id,
      date: today,
      reason,
    });

    // enviar notificação
    await sendNotification(
      random._id,
      "🎉 Você foi escolhido como PROFISSIONAL DO DIA!",
      "highlight"
    );

    console.log("✨ Destaque do dia gerado:", random.name) || random._id;
    return highlight;
  } catch (err) {
    console.error("❌ Erro no highlight Job:", err.message);
    throw err;
  }
};

// --- Endpoint público - pegar destaque de hoje
export const getTodayHighlight = async (req, res) => {
  try {
    const today = dayjs().format("YYYY_MM_DD");
    const highlight = await HighlightJob.findOne({ date: today }).populate(
      "user",
      "name email avatar"
    );

    return res.json({ success: true, highlight: highlight || null });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Erro ao obter destaque do dia.",
      error: err.message,
    });
  }
};

// --- Endpoint Admin - executar seleção manual (POST / run)
export const runManualHighlight = async (req, res) => {
  try {
    const { reason } = req.body;
    const highlight = await runDailyHighlight(
      reason || "Execução Manual via API"
    );

    if (!highlight) {
      return res.status(400).json({
        success: false,
        message: "Não foi possivel gerar destaque. (ver logs)",
      });
    }

    // popular user para resposta
    const populated = await HighlightJob.findById(highlight._id).populate(
      "user",
      "name email avatar"
    );

    return res.status(201).json({
      success: true,
      message: "Destaque gerado com sucesso!",
      highlight: {
        _id: populated._id,
        user: populated.user,
        date: populated.date,
        reason: populated.reason,
        createdAt: dayjs(populated.createdAt).format("YYYY-MM-DD HH:mm:ss"),
      },
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Erro ao executar destaque manual",
      error: err.message,
    });
  }
};

// GET /recent - Últimos N destaques (padrão 7)
export const getRecentHighlights = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit, 10) || 7;
    const list = await HighlightJob.find()
      .sort({ date: -1 })
      .limit(limit)
      .populate("user", "name email avatar");

    const formatted = list.map((h) => ({
      _id: h._id,
      user: h.user,
      date: h.date,
      reason: h.reason,
      createdAt: dayjs(h.createdAt).format("YYYY-MM-DD HH:mm:ss"),
    }));

    return res.json({
      success: true,
      total: formatted.length,
      highlights: formatted,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Erro ao obter últimos destaques",
      error: err.message,
    });
  }
};

// ---- Histórioco de destaques (Admin)
export const getHighlightHistory = async (req, res) => {
  try {
    const list = await HighlightJob.find()
      .sort({ date: -1 })
      .populate("user", "name email avatar");

    return res.json({
      success: true,
      total: list.length,
      history: list,
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Erro ao listar destaques.",
      error: err.message,
    });
  }
};

// --- DELETE /history - limpar histórico (Admin)
export const deleteHistory = async (req, res) => {
  try {
    await HighlightJob.deleteMany({});
    return res.json({
      success: true,
      message: "Histórico de destaques limpo com sucesso!",
    });
  } catch (err) {
    return res
      .status(500)
      .json({
        success: false,
        message: "Erro ao limpar histórico de destaques.",
        error: err.message,
      });
  }
};

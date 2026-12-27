// Central de notícias e destaques automáticos
import News from "../models/News.js";
import dayjs from "../config/dayjs.js";

// Listar notícias
export const getNews = async (req, res) => {
  try {
    const newsList = await News.find().sort({ createdAt: -1 });

    // Formata as datas antes de enviar
    const formatted = newsList.map((news) => ({
      _id: news._id,
      title: news.title,
      content: news.content,
      highlightUser: news.highlightUser,
      publishedAt: dayjs(news.createdAt).format("DD/MM/YYYY HH:mm:ss"),
    }));

    res.json(formatted);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao listar notícias.", error: error.message });
  }
};

// Criar notícia (admin/plataforma)
export const createNews = async (req, res) => {
  try {
    const { title, content, highlightUserId } = req.body;

    // ⚡ Garantir que createdBy seja obrigatório no banco
    if (!req.user || !req.user._id) {
      return res
        .status(401)
        .json({ message: "Usuário não autenticado para criar notícia." });
    }

    const news = await News.create({
      title,
      content,
      highlightUser: highlightUserId,
      createdBy: req.user?._id,
    });

    res.status(201).json({
      _id: news._id,
      title: news.title,
      content: news.content,
      publishedAt: dayjs(news.createdAt).format("DD/MM/YYYY HH:mm:ss"),
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao criar notícia.", error: error.message });
  }
};

// Atualizar notícia
export const updateNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news)
      return res.status(404).json({ message: "Notícia não encontrada." });

    news.title = req.body.title || news.title;
    news.content = req.body.content || news.content;

    const updatedNews = await news.save();
    res.json({
      _id: updatedNews._id,
      title: updatedNews.title,
      content: updatedNews.content,
      updatedAt: dayjs(updatedNews.updatedAt).format("DD/MM/YYYY HH:mm:ss"),
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao atualizar notícia.", error: error.message });
  }
};

// Deletar notícia
export const deleteNews = async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news)
      return res.status(404).json({ message: "Notícia não encontrada." });

    await news.deleteOne();
    res.json({ message: "Notícia deletada com sucesso." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao deletar notícia.", error: error.message });
  }
};

import express from "express";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import {
  getNews,
  createNews,
  updateNews,
  deleteNews,
  getNewsById,
} from "../controllers/newsController.js";

const router = express.Router();

// ----------------------------
// 📌 Rotas públicas
// ----------------------------
router.get("/", getNews);
// buscar noticia por id (apenas admin)
router.get("/:id", getNewsById);
// ----------------------------
// 📌 Rotas apenas Admin
// ----------------------------
// Criar notícia
router.post("/", protect, adminOnly, createNews);
// Atualizar notícia
router.put("/:id", protect, adminOnly, updateNews);

// Deletar notícia
router.delete("/:id", protect, adminOnly, deleteNews);

export default router;

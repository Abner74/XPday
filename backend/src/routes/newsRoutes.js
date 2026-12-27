import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  getNews,
  createNews,
  updateNews,
  deleteNews,
} from "../controllers/newsController.js";

const router = express.Router();

// Rotas protegidas
router.use(protect);

// Obter todas as notícias
router.get("/", getNews);

// Criar notícia (somente admin/plataforma, validar no controller)
router.post("/", createNews);

// Atualizar notícia
router.put("/:id", updateNews);

// Deletar notícia
router.delete("/:id", deleteNews);

export default router;

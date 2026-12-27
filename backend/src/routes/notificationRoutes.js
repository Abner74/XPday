import express from "express";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import {
  getMyNotifications,
  markAsRead,
  deleteNotification,
} from "../controllers/notificationController.js";

const router = express.Router();

// Todas as rotas precisam de autenticação
router.use(protect);

// Listar notificações do usuário logado
router.get("/", getMyNotifications);

// ADMIN — Marcar como lida
router.post("/:id/read", adminOnly, markAsRead);

// ADMIN — Deletar notificação
router.delete("/:id", adminOnly, deleteNotification);

export default router;

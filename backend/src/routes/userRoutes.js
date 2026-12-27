import express from "express";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import {
  getUserProfile,
  updateUserProfile,
  getAllUsers,
  getUserById,
  deleteUser,
} from "../controllers/userController.js";

const router = express.Router();

// Todas as rotas precisam de usuário logado
router.use(protect);

// 📋 Rota exclusiva para administradores
router.get("/", adminOnly, getAllUsers);

// Pegar perfil do usuário logado
router.get("/profile", getUserProfile);

// Atualizar perfil do usuário logado
router.put("/profile", updateUserProfile);

// rota para pegar um usuário por id (apenas admin)
router.get("/:id", adminOnly, getUserById);

// rota para deletar um usuário (apenas admin)
router.delete("/:id", adminOnly, deleteUser);

export default router;

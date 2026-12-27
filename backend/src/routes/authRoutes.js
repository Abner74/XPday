import express from "express";
import {
  registerUser,
  loginUser,
  checkToken,
} from "../controllers/authController.js";
import { validate, registerSchema, loginSchema } from "../utils/validators.js"; // Adicionado loginSchema
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Rotas públicas
router.post("/register", validate(registerSchema), registerUser);

// Login agora com validação para consistência
router.post("/login", validate(loginSchema), loginUser);

// 🔐 Rota de verificação se o token ainda é valido
router.get("/check-token", protect, checkToken);

export default router;

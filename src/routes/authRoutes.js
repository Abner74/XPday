import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import { validate, registerSchema, loginSchema } from "../utils/validators.js"; // Adicionado loginSchema

const router = express.Router();

// Rotas públicas
router.post("/register", validate(registerSchema), registerUser);

// Login agora com validação para consistência
router.post("/login", validate(loginSchema), loginUser);

export default router;

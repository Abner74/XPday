import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  createPayment,
  getPayments,
  getPaymentById,
} from "../controllers/paymentController.js";

const router = express.Router();

// Todas as rotas precisam de usuário logado
router.use(protect);

// Criarpagamento (escrow)
router.post("/", createPayment);

// Listar pagamentos (admin)
router.get("/", getPayments);

// Detalhes de um pagamento específico
router.get("/:id", getPaymentById);

export default router;

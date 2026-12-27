import express from "express";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import {
  createPayment,
  getPayments,
  getPaymentById,
  getPaymentsReceived,
  getAllPaymentsAdmin,
  releasePaymentAdmin,
  getPaymentsByUser,
} from "../controllers/paymentController.js";

const router = express.Router();

// Todas as rotas precisam de usuário logado
router.use(protect);

// Criarpagamento (escrow)
router.post("/", createPayment);

// Listar pagamentos (admin)
router.get("/", getPayments);

// Listar pagamentos recebidos pelo profissional
router.get("/received", protect, getPaymentsReceived);

// Listar todos os pagamentos (admin)
router.get("/admin", protect, adminOnly, getAllPaymentsAdmin);

// Obter pagamentos por usuário (admin)
router.get("/admin/user/:userId", protect, adminOnly, getPaymentsByUser);

// liberar pagamento (admin)
router.put("/admin/release/:id", protect, adminOnly, releasePaymentAdmin);

// Detalhes de um pagamento específico
router.get("/:id", getPaymentById);

export default router;

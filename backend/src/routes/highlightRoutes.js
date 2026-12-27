import express from "express";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import {
  getTodayHighlight,
  runManualHighlight,
  getRecentHighlights,
  getHighlightHistory,
  deleteHistory,
} from "../controllers/highlightController.js";

const router = express.Router();

// Público - Todos podem ver o profissinal do dia
router.get("/today", getTodayHighlight);

// Recent (autenticado é suficiente)
router.get("/recent", protect, getRecentHighlights);

// Admin - histórico completo
router.post("/run", protect, adminOnly, runManualHighlight);
router.get("/history", protect, adminOnly, getHighlightHistory);
router.delete("/history", protect, adminOnly, deleteHistory);

export default router;

import express from "express";
import Notification from "../models/Notification.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";
import dayjs from "../config/dayjs.js";

const router = express.Router();

router.post("/notification", protect, adminOnly, async (req, res) => {
  try {
    const { userId, title, message, type } = req.body;

    if (!userId || !message || !title) {
      return res.status(400).json({
        success: false,
        message: "Campos obrigatórios: userId, message ",
      });
    }

    const notif = await Notification.create({
      user: userId,
      title,
      message,
      type: type || "debug",
    });

    res.status(201).json({
      success: true,
      message: "Notificação criada manualmente",
      notification: {
        _id: notif._id,
        user: notif.user,
        title: notif.title,
        message: notif.message,
        type: notif.type,
        createdAt: dayjs(notif.createdAt).format("DD/MM/YYYY HH:mm:ss"),
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erro ao criar notificação de teste",
      error: err.message,
    });
  }
});

export default router;

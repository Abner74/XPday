import Notification from "../models/Notification.js";
import dayjs from "../config/dayjs.js";

export const createDebugNotification = async (req, res) => {
  try {
    const { message, type } = req.body;

    if (!req.user || !req.user._id) {
      return res.status(401).json({ message: "Usuário nao autenticado." });
    }

    const notification = await Notification.create({
      user: req.user._id,
      message: message || "Notificação de teste",
      type: type || "debug",
    });

    res.status(201).json({
      success: true,
      message: "Notificação de teste criada",
      notification: {
        _id: notification._id,
        message: notification.message,
        type: notification.type,
        createdAt: dayjs(notification.createdAt).format("DD//MM/YYYY HH:mm:ss"),
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Erro ao criar notificação de teste",
      error: error.message,
    });
  }
};

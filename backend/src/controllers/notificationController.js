import Notification from "../models/Notification.js";
import dayjs from "../config/dayjs.js";
import mongoose from "mongoose";

/* Função global para enviar notificações */
export const sendNotification = async (userId, message, type = "system") => {
  try {
    await Notification.create({
      user: userId,
      message,
      type,
    });
  } catch (err) {
    console.error("❌ Erro ao enviar notificação:", err.message);
  }
};

// Listar todas as notificações do usúario logado
export const getMyNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    const formatted = notifications.map((n) => ({
      _id: n._id,
      title: n.title,
      message: n.message,
      type: n.type,
      read: n.read,
      createdAt: dayjs(n.createdAt).format("DD/MM/YYYY HH:mm:ss"),
    }));

    res.json({
      success: true,
      total: notifications.length,
      notifications: formatted,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erro ao listar notificação",
      error: err.message,
    });
  }
};

// Marcar como lida (Admin)
export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "ID inválido para notificação.",
      });
    }

    // Admin pode marcar qualquer notificação
    const notification = await Notification.findById(id);

    if (!notification) {
      return res.status(404).json({
        success: false,
        message: "Notificação não encontrada.",
      });
    }

    notification.read = true;
    await notification.save();

    res.json({
      success: true,
      message: "Notificação marcada como lida.",
      notification: {
        _id: notification._id,
        user: notification.user,
        title: notification.title,
        message: notification.message,
        type: notification.type,
        read: notification.read,
        createdAt: dayjs(notification.createdAt).format("DD/MM/YYYY HH:mm:ss"),
      },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erro ao marcar notificação como lida",
      error: err.message,
    });
  }
};

// Deletar notificação
export const deleteNotification = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "ID inválido para notificação.",
      });
    }

    // Admin pode deletar qualquer notificação
    const notification = await Notification.findById(id);

    if (!notification)
      return res.status(404).json({
        success: false,
        message: "Notificação não encontrada.",
      });

    await notification.deleteOne();

    res.json({
      success: true,
      message: "Notificação marcada como lida.",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Erro ao deletar notificação",
      error: err.message,
    });
  }
};

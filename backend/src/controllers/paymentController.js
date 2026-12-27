// Simulação/integração de pagamentos escrow
import Payment from "../models/Payment.js";
import Task from "../models/Task.js";
import mongoose from "mongoose";

// Criar pagamento (escrow)
export const createPayment = async (req, res) => {
  try {
    const {
      taskId,
      amount,
      method,
      description,
      receivedBy: bodyReceiver,
    } = req.body;

    if (!taskId || !mongoose.Types.ObjectId.isValid(taskId)) {
      return res
        .status(400)
        .json({ message: "ID da tarefa inválido ou ausente." });
    }

    // Busca a tarefa relacionada ao pagamento
    const task = await Task.findById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Tarefa não encontrada." });
    }

    // Define quem vai receber o pagamento
    let receivedBy = bodyReceiver;
    if (!receivedBy && task.assignedTo) {
      receivedBy = task.assignedTo.toString();
    }

    if (!receivedBy) {
      return res.status(400).json({
        message:
          "O campo 'receivedBy' é obrigatório. Informe o profissional ou atribua a tarefa a alguém.",
      });
    }

    // Verifica se a empresa logada é quem criou a tarefa
    if (task.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message:
          "Apenas a empresa criadora da tarefa pode efetuar o pagamento.",
      });
    }

    // Cria o pagamento (escrow)
    const payment = await Payment.create({
      task: taskId,
      amount,
      paidBy: req.user._id, // empresa que paga
      receivedBy, // profissional que vai receber
      method: method || "PIX",
      description: description || "",
      status: "pending", // aguardando liberação
    });

    // 🟢 Atualiza o status da tarefa para "concluída"
    try {
      await Task.findByIdAndUpdate(taskId, { status: "concluida" });
      console.log(`✅ Status da tarefa ${taskId} atualizado para 'concluída'`);
    } catch (updateError) {
      console.warn(
        "⚠️ Falha ao atualizar status da tarefa:",
        updateError.message
      );
    }

    // Retorno Final
    res.status(201).json({
      success: true,
      message: "Pagamento criado com sucesso!",
      payment,
    });
  } catch (error) {
    console.error("❌ Erro ao criar pagamento:", error);
    res.status(500).json({
      message: "Erro ao criar pagamento.",
      error: error.message,
    });
  }
};

// 📋 Listar pagamentos (empresa, profissional ou admin)
export const getPayments = async (req, res) => {
  try {
    let filter = {};

    // 🔹 Empresa → pagamentos que ela criou (paidBy)
    if (req.user.role === "empresa") {
      filter = { paidBy: req.user._id };
    }

    // 🔹 Profissional → pagamentos que ele recebeu (receivedBy)
    else if (req.user.role === "profissional") {
      filter = { receivedBy: req.user._id };
    }

    // 🔹 Admin → vê todos
    else if (req.user.role === "admin") {
      filter = {};
    }

    const payments = await Payment.find(filter)
      .populate("task", "title price status")
      .populate("paidBy", "name email role")
      .populate("receivedBy", "name email role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      total: payments.length,
      payments,
    });
  } catch (error) {
    console.error("❌ Erro ao listar pagamentos:", error);
    res.status(500).json({
      message: "Erro ao listar pagamentos.",
      error: error.message,
    });
  }
};

// Obter pagamento por ID
export const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id)
      .populate("task", "title price status")
      .populate("paidBy", "name email role")
      .populate("receivedBy", "name email role");

    if (!payment)
      return res.status(404).json({ message: "Pagamento não encontrado." });

    res.status(200).json(payment);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao obter pagamento.",
      error: error.message,
    });
  }
};

// 📩 Listar pagamentos recebidos pelo profissional
export const getPaymentsReceived = async (req, res) => {
  try {
    const payments = await Payment.find({ receivedBy: req.user._id })
      .populate({
        path: "task",
        select: "title price status",
      })
      .populate({
        path: "paidBy",
        select: "name email role",
      })
      .populate({
        path: "receivedBy",
        select: "name email role",
      });

    res.status(200).json({
      success: true,
      total: payments.length,
      payments,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erro ao listar pagamentos recebidos.",
      error: error.message,
    });
  }
};

// 🔍 Listar todos os pagamentos (admin)
export const getAllPaymentsAdmin = async (req, res) => {
  try {
    const payments = await Payment.find()
      .populate({
        path: "task",
        select: "title price status",
      })
      .populate({
        path: "paidBy",
        select: "name email role",
      })
      .populate({
        path: "receivedBy",
        select: "name email role",
      });

    res.status(200).json({
      success: true,
      total: payments.length,
      payments,
    });
  } catch (error) {
    console.error("❌ Erro ao listar todos os pagamentos:", error);
    res.status(500).json({
      message: "Erro ao listar todos os pagamentos.",
      error: error.message,
    });
  }
};

// 🔓 Liberar pagamento (Admin)
export const releasePaymentAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    // Verifica ID válido
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID de pagamento inválido." });
    }

    // Busca o pagamento
    const payment = await Payment.findById(id);
    if (!payment) {
      return res.status(404).json({ message: "Pagamento não encontrado." });
    }

    // Se já estiver liberado
    if (payment.status === "released") {
      return res.status(400).json({
        message: "Este pagamento já foi liberado anteriormente.",
      });
    }

    // Atualiza o status
    payment.status = "released";
    payment.releasedAt = new Date();
    await payment.save();

    return res.status(200).json({
      success: true,
      message: "Pagamento liberado com sucesso!",
      payment,
    });
  } catch (error) {
    console.error("❌ Erro ao liberar pagamento:", error);
    return res.status(500).json({
      message: "Erro ao liberar pagamento.",
      error: error.message,
    });
  }
};

// Obter pagamentos pelo ID de um usuário (Admin)
export const getPaymentsByUser = async (req, res) => {
  try {
    const userId = req.params.userId;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: "ID de usuário inválido." });
    }

    // Pagamentos feitos pelo usuário (empresa)
    const paid = await Payment.find({ paidBy: userId })
      .populate("task", "title price status")
      .populate("receivedBy", "name email role");

    // Pagamentos recebidos pelo usuário (profissional)
    const received = await Payment.find({ receivedBy: userId })
      .populate("task", "title price status")
      .populate("paidBy", "name email role");

    res.json({
      success: true,
      userId,
      totalPaid: paid.length,
      totalReceived: received.length,
      paid,
      received,
    });
  } catch (error) {
    res.status(500).json({
      message: "Erro ao obter pagamentos do usuário.",
      error: error.message,
    });
  }
};

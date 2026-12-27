// Regras de escrow e repasse
// src/services/paymentService.js
import Payment from "../models/Payment.js";
import Task from "../models/Task.js";
import User from "../models/User.js";

/**
 * createEscrowPayment:
 * - cria o Payment com status 'in_hold' (valor reservado)
 * - parâmetro payerId: user que pagou (empresa)
 */
export const createEscrowPayment = async ({ taskId, amount, payerId }) => {
  // validações básicas
  const task = await Task.findById(taskId);
  if (!task)
    throw Object.assign(new Error("Tarefa não encontrada"), {
      statusCode: 404,
    });

  const payment = await Payment.create({
    task: taskId,
    amount,
    paidBy: payerId,
    status: "in_hold",
  });
  // opcional: link payment id no task
  return payment;
};

/**
 * releasePayment:
 * - verifica condições (task concluída e aprovada)
 * - define receivedBy (assignedTo do task) e altera status para 'released'
 * - retorna payment atualizado
 */
export const releasePayment = async (paymentId, operatorId) => {
  const payment = await Payment.findById(paymentId).populate("task");
  if (!payment)
    throw Object.assign(new Error("Pagamento não encontrado"), {
      statusCode: 404,
    });

  if (payment.status === "released") {
    throw Object.assign(new Error("Pagamento já liberado"), {
      statusCode: 400,
    });
  }

  const task = await Task.findById(payment.task._id);
  if (!task)
    throw Object.assign(new Error("Tarefa vinculada não encontrada"), {
      statusCode: 404,
    });

  // checar se tarefa está marcada como concluída
  if (task.status !== "concluída") {
    throw Object.assign(new Error("Tarefa ainda não está concluída"), {
      statusCode: 400,
    });
  }

  // obter assignedTo
  const receiverId = task.assignedTo;
  if (!receiverId)
    throw Object.assign(new Error("Tarefa não possui profissional designado"), {
      statusCode: 400,
    });

  payment.receivedBy = receiverId;
  payment.status = "released";
  payment.releasedAt = new Date();

  await payment.save();

  // aqui, se quiser, você pode registrar um histórico financeiro no usuário
  // ex: User.findByIdAndUpdate(receiverId, { $inc: { balance: payment.amount } });

  return payment;
};

/**
 * refundPayment: devolve/estorna o pagamento para empresa
 */
export const refundPayment = async (paymentId, operatorId) => {
  const payment = await Payment.findById(paymentId);
  if (!payment)
    throw Object.assign(new Error("Pagamento não encontrado"), {
      statusCode: 404,
    });

  if (payment.status === "refunded") {
    throw Object.assign(new Error("Pagamento já estornado"), {
      statusCode: 400,
    });
  }

  payment.status = "refunded";
  payment.releasedAt = new Date();
  await payment.save();

  // integração com gateway real seria chamada aqui

  return payment;
};

export default {
  createEscrowPayment,
  releasePayment,
  refundPayment,
};

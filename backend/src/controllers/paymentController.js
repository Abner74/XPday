// Simulação/integração de pagamentos escrow
import Payment from "../models/Payment.js";

// Criar pagamento (escrow)
export const createPayment = async (req, res) => {
  try {
    const { taskId, amount } = req.body;

    const payment = await Payment.create({
      task: taskId,
      amount,
      paidBy: req.user._id,
      status: "pending",
    });

    res.status(201).json(payment);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao criar pagamento.", error: error.message });
  }
};

//Listar pagamentos do usuário

export const getPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ paidBy: req.user._id });
    res.json(payments);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao listar pagamentos.", error: error.message });
  }
};

// Obter pagamento por ID
export const getPaymentById = async (req, res) => {
  try {
    const payment = await Payment.findById(req.params.id);
    if (!payment)
      return res.status(404).json({ message: "Pagamento nao encontrado." });
    res.json(payment);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao obter pagamento.", error: error.message });
  }
};

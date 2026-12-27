// Schema de pagamentos
import mongoose from "mongoose";

const paymentSchema = new mongoose.Schema(
  {
    task: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Task",
      required: true,
    },
    paidBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // empresa que paga
    },
    receivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true, // profissional que vai receber
    },
    amount: {
      type: Number,
      required: [true, "O valor do pagamento é obrigatório."],
    },
    status: {
      type: String,
      enum: ["pending", "in_hold", "released", "refunded"],
      default: "pending",
    },
    releasedAt: {
      type: Date,
      default: null, // quando o escrow for liberado
    },
  },
  {
    timestamps: true,
  }
);

const Payment = mongoose.model("Payment", paymentSchema);

export default Payment;

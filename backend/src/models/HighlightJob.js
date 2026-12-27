import mongoose from "mongoose";

const highlightSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "O usuário da notificação é obrigatório."],
    },
    reason: {
      type: String,
      default: "Destaque automático do dia",
    },
    date: {
      type: String,
      required: [true, "A data do destaque é obrigatória."],
    },
  },
  { timestamps: true }
);

const HighlightJob = mongoose.model("HighlightJob", highlightSchema);

export default HighlightJob;

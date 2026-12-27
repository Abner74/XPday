import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "O usuário da notificação é obrigatório."],
    },
    title: {
      type: String,
      required: [true, "O título da notificação é obrigatório."],
      trim: true,
    },
    message: {
      type: String,
      required: [true, "A mensagem da notificação é obrigatória."],
      trim: true,
    },
    type: {
      type: String,
      enum: ["system", "payment", "task", "news", "highlight", "debug"],
      default: "system",
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Notification = mongoose.model("Notification", notificationSchema);

export default Notification;

// Schema de tarefas
import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "O titulo da tarefa é obrigatório."],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "A descrição é obrigatória."],
      trim: true,
    },
    price: {
      type: Number,
      required: [true, "O valor da tarefa é obrigatório."],
    },
    dueDate: {
      type: Date,
      required: [true, "A data de entrega é obrigatória."],
    },
    status: {
      type: String,
      enum: ["aberta", "em andamento", "concluida", "pendente", "cancelada"],
      default: "aberta",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // Empresa criou a tarefa
    },
  },
  {
    timestamps: true,
  }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;

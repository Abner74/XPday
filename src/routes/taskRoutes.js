import express from "express";
import { protect } from "../middlewares/authMiddleware.js";
import {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

const router = express.Router();

// Todas as rotas precisam de usuário logado
router.use(protect);

// CRUD de tarefas
router.post("/", createTask); // criar tarefa (empresa)
router.get("/", getTasks); // listar tarefas (todos)
router.get("/:id", getTaskById); // obter tarefa por id (todos)
router.put("/:id", updateTask); // atualizar tarefa (empresa)
router.delete("/:id", deleteTask); // deletar tarefa (empresa)

export default router;

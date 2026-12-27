// CRUD de tarefas e validações
import Task from "../models/Task.js";

// Criar tarefa (empresa)
export const createTask = async (req, res) => {
  try {
    const { title, description, price, dueDate } = req.body;

    //Validar se é empresa
    if (req.user.role !== "empresa")
      return res
        .status(403)
        .json({ message: "Apenas empresas podem criar tarefas." });

    const task = await Task.create({
      title,
      description,
      price,
      dueDate,
      createdBy: req.user._id,
    });

    res.status(201).json(task);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao criar tarefa.", error: error.message });
  }
};

// Listar tarefas
export const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao listar tarefas.", error: error.message });
  }
};

// Obter tarefa por ID
export const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task)
      return res.status(404).json({ message: "Tarefa não encontrada." });
    res.json(task);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao obter tarefa.", error: error.message });
  }
};

// Atualizar tarefa
export const updateTask = async (req, res) => {
  console.log("Atualizando tarefa...");
  try {
    const task = await Task.findById(req.params.id);
    if (!task)
      return res.status(404).json({ message: "Tarefa não encontrada." });

    // Só a empresa que criou a tarefa pode atualizar
    if (task.createdBy.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Acesso negado" });

    task.title = req.body.title || task.title;
    task.description = req.body.description || task.description;
    task.price = req.body.price || task.price;
    task.status = req.body.status || task.status;
    task.dueDate = req.body.dueDate || task.dueDate;

    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao atualizar tarefa.", error: error.message });
  }
};

// Deletar tarefa
export const deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task)
      return res.status(404).json({ message: "Tarefa não encontrada." });

    if (task.createdBy.toString() !== req.user._id.toString())
      return res.status(403).json({ message: "Acesso negado" });

    await task.deleteOne();
    res.json({ message: "Tarefa deletada com sucesso." });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao deletar tarefa.", error: error.message });
  }
};

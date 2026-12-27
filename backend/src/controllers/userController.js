// Ações dos usuarios (profissionais, empresas)
import User from "../models/User.js";
import mongoose from "mongoose";

// Obter perfil do usuário logado
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");
    if (!user)
      return res.status(404).json({ message: "Usuário não encontrado." });
    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao obter perfil do usuário.",
      error: error.message,
    });
  }
};

// Atualizar perfil do usuário logado
export const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user)
      return res.status(404).json({ message: "Usuário não encontrado." });

    user.name = req.body.name || user.name;
    user.email = req.body.email || user.email;
    user.bio = req.body.bio || user.bio;
    user.avatar = req.body.avatar || user.avatar;
    if (req.body.password) user.password = req.body.password;

    const updateUser = await user.save();

    res.status(200).json({
      message: "Perfil atualizado com sucesso!",
      user: {
        _id: updateUser._id,
        name: updateUser.name,
        email: updateUser.email,
        role: updateUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Erro ao atualizar perfil do usuário.",
      error: error.message,
    });
  }
};

// 📋 Listar todos os usuários (apenas para admin)
export const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password");
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({
      message: "Erro ao listar usuários.",
      error: error.message,
    });
  }
};

// Buscar usuário por ID (apenas admin)
export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validação simples do ObjectId para evitar CastError
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID de usuário inválido." });
    }

    const user = await User.findById(id).select("-password");
    if (!user)
      return res.status(404).json({ message: "Usuário não encontrado." });

    return res.status(200).json(user);
  } catch (error) {
    console.error("Erro ao buscar usuário por id:", error);
    if (error.name === "CastError") {
      return res.status(400).json({ message: "ID de usuário inválido." });
    }
    return res
      .status(500)
      .json({ message: "Erro ao buscar usuário.", error: error.message });
  }
};

// 🗑️ Deletar Usúario (somente admin)
export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Verifica se o usuário logado é admin
    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ message: "Apenas administradores podem excluir usuários." });
    }

    // Validação do ID
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "ID de usuário inválido." });
    }

    // verifica se o usúario existe
    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: "Usuário nao encontrado." });
    }

    // Excluir o usúario
    await user.deleteOne();

    res.status(200).json({ message: "Usuário removido com sucesso!" });
  } catch (error) {
    res.status(500).json({
      message: "Erro ao deletar usuário.",
      error: error.message,
    });
  }
};

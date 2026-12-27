// Login, registro e logout

import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// 📥 Registro
export const registerUser = async (req, res) => {
  const { name, email, password, role, companyName } = req.body; // Adicionado companyName no destructuring
  try {
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: "Usuário já existe." });

    // Validação específica para empresas (regra de negócio: companyName obrigatório)
    if (role === "empresa" && (!companyName || companyName.trim() === "")) {
      return res
        .status(400)
        .json({ message: "Empresas precisam fornecer um nome de empresa." });
    }

    const user = await User.create({
      name,
      email,
      password,
      role,
      companyName: role === "empresa" ? companyName : undefined,
    });

    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      companyName: user.companyName,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Erro no registro:", error);
    res.status(500).json({ message: "Erro no registro.", error });
  }
};

// 🔑 Login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email }).select("+password");
    if (!user)
      return res.status(401).json({ message: "Usuário não encontrado." });

    const match = await user.matchPassword(password); // Corrigido para matchPassword (typo no original)
    if (!match) return res.status(401).json({ message: "Senha incorreta." });

    res.status(200).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      companyName: user.companyName,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error("Erro no login:", error);
    res.status(500).json({ message: "Erro no login.", error });
  }
};

// 🔎 Verificar se o token jwt ainda é válido
export const checkToken = async (req, res) => {
  try {
    // req.user é preenchido pelo middleware "protect"
    const user = req.user;
    if (!user) {
      return res.status(401).json({ message: "Token inválido ou expirado." });
    }

    res.status(200).json({
      success: true,
      message: "Token válido.",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erro ao verificar token.",
      error: error.message,
    });
  }
};

// Protege rotas (jwt)

import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    let token;

    // ✅ Pega o token do header Authorization
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      // ⚡ Verifica se o token existe antes de decodificar
      if (!token) {
        return res
          .status(401)
          .json({ message: "Sem token, autorização negada." });
      }

      // Decodifica o token
      let decoded;
      try {
        decoded = jwt.verify(token, process.env.JWT_SECRET);
      } catch (err) {
        console.error("Token JWT inválido:", err);
        return res
          .status(401)
          .json({ message: "Token inválido ou expirado.", error: err.message });
      }

      // Busca o usuário no banco
      req.user = await User.findById(decoded.id).select("-password");

      // ⚠️ tratamento para token de usuário deletado
      if (!req.user) {
        return res
          .status(401)
          .json({
            message:
              "Usuário não encontrado ou token vinculado a conta inexistente.",
          });
      }
    } else {
      return res
        .status(401)
        .json({ message: "Sem token, autorização negada." });
    }

    next();
  } catch (error) {
    console.error("Erro no middleware de autenticação:", error);
    return res
      .status(401)
      .json({ message: "Erro na autenticação.", error: error.message });
  }
};

// Permite acesso apenas a administradores
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next(); // ✅ usuário é admin, continua
  } else {
    res.status(403).json({ message: "Acesso negado: apenas administradores." });
  }
};

// Novo middleware para autorizar roles (regra de negócio: rotas específicas por perfil)
export const authorize =
  (...roles) =>
  (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res
        .status(403)
        .json({ message: "Acesso negado. Role insuficiente." });
    }
    next();
  };

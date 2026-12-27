// Conexão com MongoDB (Community local / Atlas produção)

import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

let listenersRegistered = false;

const registerConnectionListeners = () => {
  if (listenersRegistered) return;
  listenersRegistered = true;

  mongoose.connection.on("error", (err) => {
    console.error("❌ Erro na conexão MongoDB:", err.message);
  });

  mongoose.connection.on("disconnected", () => {
    console.warn("⚠️ MongoDB desconectado.");
  });
};

const connectDB = async (uri) => {
  const targetUri = uri || process.env.MONGO_URI;
  if (!targetUri) {
    throw new Error("MONGO_URI não definida nas variáveis de ambiente.");
  }

  registerConnectionListeners();

  // 0 = desconectado; evita múltiplas conexões desnecessárias
  if (mongoose.connection.readyState === 0) {
    try {
      await mongoose.connect(targetUri, {
        serverSelectionTimeoutMS: 5000, // evita travar se der erro de rede
      });
      console.log("✅ MongoDB conectado com sucesso!");
    } catch (error) {
      console.error("❌ Falha ao conectar ao MongoDB:", error.message);
      throw error;
    }
  }
};

export default connectDB;

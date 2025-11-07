// Conexão com mongoDB Atlas

import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const connectDB = async (uri) => {
  // se estiver desconectado, não conectar de novo
  if (mongoose.connection.readyState === 0) {
    // 0 = desconectado
    await mongoose.connect(uri || process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // evita travar se der erro de rede
    });
    console.log("✅ MongoDB conectado com sucesso!");
  }
};

export default connectDB;

import mongoose from "mongoose";

const uri =
  "mongodb+srv://abnerestudoprog_db_user:vFF0H7IM850pRTAf@xpday-cluster.5dl3ncf.mongodb.net/test";

mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ Conectou com sucesso ao MongoDB Atlas!");
    return mongoose.connection.close();
  })
  .catch((err) => console.error("❌ Erro ao conectar:", err.message));

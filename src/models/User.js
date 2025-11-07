// Schema de usuarios

import mongoose from "mongoose";
import bcrypt from "bcrypt";

// Estrutura basíca do Schema
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "O nome é obrigatório."],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "O e-mail é obrigatório."],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "A senha é obrigatória."],
      minlength: 6,
      select: false, // por segurança, não retorna a senha por padrão
    },
    role: {
      type: String,
      enum: ["profissional", "empresa", "admin"],
      required: true,
    },
    avatar: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      maxlength: 200,
    },
    companyName: {
      type: String,
      required: function () {
        return this.role === "empresa";
      },
    },
    verified: {
      type: Boolean,
      default: false,
    },
    // Novos campos para regras de negócio (XP e níveis para profissionais)
    xp: {
      type: Number,
      default: 0,
      min: 0,
    },
    level: {
      type: Number,
      default: 1,
      min: 1,
    },
  },
  { timestamps: true }
);

// Antes de salvar, criptografa a senha
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

// Método para comparar senhas no login
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;

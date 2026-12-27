import mongoose from "mongoose";

const newsSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "O título da notícia é obrigatório."],
      trim: true,
    },
    content: {
      type: String,
      required: [true, "O conteúdo da notícia é obrigatório."],
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "O criador da notícia é obrigatório."],
    },
    highlightUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  { timestamps: true }
);

const News = mongoose.model("News", newsSchema);

export default News;

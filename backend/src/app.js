// Monta middlewares e rotas principais

import express from "express";
import cors from "cors";
import helmet from "helmet";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";
import newsRoutes from "./routes/newsRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import debugRoutes from "./routes/debugRoutes.js";
import highlightRoutes from "./routes/highlightRoutes.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

// Rotas
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/payments", paymentRoutes);
app.use("/api/news", newsRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/debug", debugRoutes);
app.use("/api/highlight", highlightRoutes);
app.use(errorHandler);

export default app;

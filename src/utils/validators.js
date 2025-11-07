// Funções de validação com Zod
import { z } from "zod";

/* Schema Zod */

export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["empresa", "profissional", "admin"]), // Adicionado "admin"
  companyName: z.string().min(1).optional(), // Adicionado, mas será obrigatório no controller se role === "empresa"
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const taskSchema = z.object({
  title: z.string().min(3),
  description: z.string().min(5),
  price: z.number().nonnegative(),
  dueDate: z.string().datetime().optional().or(z.date().optional()), // aceita iso string
});

export const paymentCreateSchema = z.object({
  taskId: z.string().min(1),
  amount: z.number().positive(),
});

export const newsCreateSchema = z.object({
  title: z.string().min(3),
  content: z.string().min(10),
  highlightUserId: z.string().optional().nullable(),
});

// Middleware genérico

export const validate = (schema) => (req, res, next) => {
  try {
    const result = schema.parse(req.body);
    req.body = result; // body validado e transformado
    return next();
  } catch (err) {
    return res.status(400).json({
      success: false,
      message: "Validação falhou",
      error: err.errors || err.message,
    });
  }
};

export default {
  registerSchema,
  loginSchema,
  taskSchema,
  paymentCreateSchema,
  newsCreateSchema,
  validate,
};

// Envio de e-mails autmáticos (nodemailer)
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
  secure: process.env.SMTP_SECURE || false, // true se 465
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

/**
 * sendEmail:
 *  - to: destinatário
 *  - subject: assunto
 *  - html/text: conteúdo
 */

export const sendEmail = async ({ to, subject, text, html }) => {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to,
      subject,
      text,
      html,
    });
    console.log("Email enviado:", info.messageId);
    return info;
  } catch (err) {
    console.error("Erro enviando email:", err);
    throw err;
  }
};

export default sendEmail;

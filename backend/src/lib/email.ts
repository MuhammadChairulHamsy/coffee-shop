import type { SendEmailParams } from "@/types/email.js";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

export async function sendEmail({ to, subject, html, text }: SendEmailParams) {
  try {
    const info = await transporter.sendMail({
      from: `"Coffesy" <${process.env.GMAIL_USER}>`,
      to,
      subject,
      html,
      text: text ?? html.replace(/<[^>]*>/g, ""),
    });
    console.log("📧 Email terkirim:", info.messageId);
    return info;
  } catch (error) {
    console.error("❌ Gagal kirim email:", error);
    throw error;
  }
}
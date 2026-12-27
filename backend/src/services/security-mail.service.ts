import { sendEmail } from "../lib/email.js";

export async function sendSecurityAlert(
  email: string,
  name: string,
  event: "2fa_enabled" | "2fa_disabled" | "password_changed",
) {
  const subjects = {
    "2fa_enabled": "2FA Diaktifkan di Akun Coffesy Anda",
    "2fa_disabled": "2FA Dinonaktifkan di Akun Coffesy Anda",
    "password_changed": "Password Akun Coffesy Berhasil Diubah",
  };

  const messages = {
    "2fa_enabled":
      "Autentikasi Dua Faktor (2FA) telah diaktifkan pada akun Anda.",
    "2fa_disabled":
      "2FA telah dinonaktifkan pada akun Anda. Jika ini bukan Anda, segera hubungi admin.",
    "password_changed":
      "Password akun Anda baru saja diubah. Semua sesi lain telah dicabut.",
  };

  void sendEmail({
    to: email,
    subject: subjects[event],
    html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2>Halo ${name},</h2>
        <p>${messages[event]}</p>
        <p style="color:#666;font-size:12px;">Jika ini bukan Anda, segera amankan akun Anda.</p>
      </div>
    `,
    text: messages[event],
  });
}
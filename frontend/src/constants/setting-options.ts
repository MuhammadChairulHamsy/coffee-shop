import { CreditCard, QrCode, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";

/* ---------- Payment Gateways ---------- */

export const PAYMENT_GATEWAYS: {
  id: "midtrans" | "qris" | "xendit";
  name: string;
  desc: string;
  sub: string;
  icon: LucideIcon;
}[] = [
  {
    id: "midtrans",
    name: "Midtrans",
    desc: "Payment Gateway",
    sub: "Payment Gateway",
    icon: CreditCard,
  },
  {
    id: "qris",
    name: "QRIS",
    desc: "Pembayaran Instan",
    sub: "Pembayaran Instan",
    icon: QrCode,
  },
  {
    id: "xendit",
    name: "Xendit",
    desc: "Payment Gateway",
    sub: "Payment Gateway",
    icon: Wallet,
  },
];

/* ---------- Couriers ---------- */

export const COURIERS: {
  id: "jne" | "gosend" | "jnt" | "sicepat";
  name: string;
  desc: string;
  sub: string;
}[] = [
  {
    id: "jne",
    name: "JNE",
    desc: "Reguler, YES, OKE",
    sub: "Kurir Reguler & YES",
  },
  {
    id: "gosend",
    name: "GoSend",
    desc: "Same-Day & Instant",
    sub: "Pengiriman Same-Day",
  },
  {
    id: "jnt",
    name: "J&T Express",
    desc: "Reguler & Cargo",
    sub: "Reguler & Cargo",
  },
  {
    id: "sicepat",
    name: "SiCepat",
    desc: "Reguler, BEST, Halu",
    sub: "Reguler, BEST, Halu",
  },
];

/* ---------- Email Notification Options ---------- */

export const EMAIL_NOTIFICATIONS = [
  {
    key: "notifyEmailNewOrder",
    label: "Pesanan Baru",
    desc: "Setiap ada pesanan masuk",
  },
  {
    key: "notifyEmailPayment",
    label: "Pembayaran Berhasil",
    desc: "Konfirmasi pembayaran pelanggan",
  },
  {
    key: "notifyEmailLowStock",
    label: "Stok Menipis",
    desc: "Jika stok produk < 10",
  },
  {
    key: "notifyEmailNewReview",
    label: "Ulasan Baru",
    desc: "Pelanggan menulis ulasan",
  },
] as const;

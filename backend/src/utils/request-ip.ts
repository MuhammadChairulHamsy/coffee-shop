import type { Request } from "express";

export function getClientIp(req: Request): string | null {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff.length > 0) {
    const first = xff.split(",")[0]?.trim();
    if (first) return normalizeIp(first);
  }

  const realIp = req.headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.length > 0) {
    return normalizeIp(realIp.trim());
  }

  const raw = req.ip ?? req.socket?.remoteAddress ?? null;
  return raw ? normalizeIp(raw) : null;
}

function normalizeIp(ip: string): string {
  if (ip === "::1") return "127.0.0.1";
  if (ip.startsWith("::ffff:")) return ip.replace("::ffff:", "");
  return ip;
}
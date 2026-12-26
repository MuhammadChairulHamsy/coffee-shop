import { prisma } from "./prisma.js";
import { ForbiddenError } from "./errors.js";

const MAX_FAILED = 5;
const LOCK_MINUTES = 15;

export async function checkTwoFactorLock(userId: string) {
  const tf = await prisma.twoFactor.findFirst({
    where: { userId },
  });
  if (!tf?.lockedUntil) return;

  if (tf.lockedUntil > new Date()) {
    const remaining = Math.ceil(
      (tf.lockedUntil.getTime() - Date.now()) / 60000,
    );
    throw new ForbiddenError(
      `2FA terkunci. Coba lagi dalam ${remaining} menit.`,
      "2FA_LOCKED",
    );
  }
}

export async function recordTwoFactorFailure(userId: string) {
  const tf = await prisma.twoFactor.findFirst({ where: { userId } });
  if (!tf) return;

  const failed = tf.failedVerificationCount + 1;
  const lockedUntil =
    failed >= MAX_FAILED
      ? new Date(Date.now() + LOCK_MINUTES * 60000)
      : null;

  await prisma.twoFactor.update({
    where: { id: tf.id },
    data: {
      failedVerificationCount: failed,
      ...(lockedUntil && { lockedUntil }),
    },
  });
}

export async function resetTwoFactorFailure(userId: string) {
  const tf = await prisma.twoFactor.findFirst({ where: { userId } });
  if (!tf) return;
  await prisma.twoFactor.update({
    where: { id: tf.id },
    data: { failedVerificationCount: 0, lockedUntil: null },
  });
}
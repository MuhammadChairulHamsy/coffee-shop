import { env } from "./env.js";
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma.js";
import { sendEmail } from "./email.js";
import { passwordSchema } from "@/schemas/auth.schema.js";
import { twoFactor } from "better-auth/plugins";
import { sendSecurityAlert } from "@/services/security-mail.service.js";
import { createAuthMiddleware } from "better-auth/api";
import { logAudit } from "@/services/audit.service.js";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  baseURL: "http://localhost:3001",
  secret: env.BETTER_AUTH_SECRET,
  trustedOrigins: ["http://localhost:3000"],
  appName: "Coffesy",

  rateLimit: {
    enabled: true,
    window: 60,
    max: 100,
    customRules: {
      "/sign-in/email": { window: 60, max: 5 },
      "/sign-up/email": { window: 60, max: 3 },
      "/request-password-reset": { window: 60, max: 3 },
      "/send-verification-email": { window: 60, max: 3 },
      "/get-session": false,
    },
  },

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    autoSignIn: false,
    requireEmailVerification: true,

    validatePassword: async ({ password }: { password: string }) => {
      const result = passwordSchema.safeParse(password);
      if (!result.success) {
        return {
          valid: false,
          message: result.error.issues[0]?.message ?? "Password tidak valid",
        };
      }
      return { valid: true };
    },

    sendResetPassword: async ({ user, url }) => {
      void sendEmail({
        to: user.email,
        subject: "Reset password coffesy",
        html: `
          <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
            <h2>Halo ${user.name},</h2>
            <p>Kami menerima permintaan untuk mereset password akun Coffesy Anda.</p>
            <p>Klik tombol di bawah untuk membuat password baru:</p>
            <a href="${url}"
               style="display: inline-block; padding: 12px 24px; background: #b45309; color: white; text-decoration: none; border-radius: 6px; margin: 16px 0;">
              Reset Password
            </a>
            <p style="color: #666; font-size: 12px;">
              Link ini berlaku 1 jam. Jika Anda tidak meminta reset password, abaikan email ini.
            </p>
          </div>
        `,
        text: `Reset password Anda: ${url}`,
      });
    },
    onPasswordReset: async ({ user }) => {
      console.log(`✅ Password berhasil di-reset untuk ${user.email}`);
    },
  },

  emailVerification: {
    sendOnSignUp: true,
    autoSignInAfterVerification: true,

    sendVerificationEmail: async ({ user, url }) => {
      const frontendUrl = process.env.FRONTEND_URL || "http://localhost:3000";
      const urlObj = new URL(url);
      urlObj.searchParams.set("callbackURL", `${frontendUrl}/`);
      const verifyLink = urlObj.toString();

      void sendEmail({
        to: user.email,
        subject: "Verifikasi Email Coffesy",
        html: `
      <div style="font-family: sans-serif; max-width: 480px; margin: 0 auto;">
        <h2>Halo ${user.name},</h2>
        <p>Terima kasih telah mendaftar di Coffesy.</p>
        <p>Klik tombol di bawah untuk memverifikasi email Anda:</p>
        <a href="${verifyLink}" 
           style="display: inline-block; padding: 12px 24px; background: #b45309; color: white; text-decoration: none; border-radius: 6px; margin: 16px 0;">
          Verifikasi Email
        </a>
        <p style="color: #666; font-size: 12px;">
          Link ini berlaku 1 jam. Jika Anda tidak mendaftar, abaikan email ini.
        </p>
      </div>
    `,
        text: `Verifikasi email Anda: ${verifyLink}`,
      });
    },
  },
  socialProviders: {
    google: {
      clientId: env.GOOGLE_CLIENT_ID!,
      clientSecret: env.GOOGLE_CLIENT_SECRET!,
      redirectURI: "http://localhost:3001/api/auth/callback/google",
    },
  },

  plugins: [
    twoFactor({
      issuer: "Coffesy",
      totpOptions: {
        digits: 6,
        period: 30,
      },
      backupCodeOptions: {
        amount: 10,
        length: 10,
        storeBackupCodes: "encrypted",
      },
      accountLockout: {
        enabled: true,
        maxFailedAttempts: 5,
        durationSeconds: 900,
      },
    }),
  ],
  advanced: {
    ipAddress: {
      ipAddressHeaders: ["x-forwarded-for", "x-real-ip"],
    },
  },

  hooks: {
    after: createAuthMiddleware(async (ctx) => {
      const path = ctx.path;
      const userId =
        ctx.context.session?.user?.id ?? ctx.context.newSession?.user?.id;
      if (!userId) return;

      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { email: true, name: true },
      });
      if (!user) return;

      const requestHeaders = (ctx as any).headers as Headers | undefined;
      const xff = requestHeaders?.get?.("x-forwarded-for");
      const ipAddress = xff
        ? (xff.split(",")[0]?.trim() ?? null)
        : (requestHeaders?.get?.("x-real-ip") ?? null);
      const userAgent = requestHeaders?.get?.("user-agent") ?? null;

      if (path === "/two-factor/enable") {
        await sendSecurityAlert(user.email, user.name, "2fa_enabled");
        await logAudit({
          userId,
          action: "ENABLE_2FA",
          entity: "TwoFactor",
          entityId: userId,
          ipAddress,
          userAgent,
          meta: { method: "totp" },
        });
      } else if (path === "/two-factor/disable") {
        await sendSecurityAlert(user.email, user.name, "2fa_disabled");
        await logAudit({
          userId,
          action: "DISABLE_2FA",
          entity: "TwoFactor",
          entityId: userId,
          ipAddress,
          userAgent,
          meta: {},
        });
      } else if (path === "/change-password") {
        await sendSecurityAlert(user.email, user.name, "password_changed");
        await logAudit({
          userId,
          action: "CHANGE_PASSWORD",
          entity: "User",
          entityId: userId,
          ipAddress,
          userAgent,
          meta: {},
        });
      }
    }),
  },

  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: true,
        input: false,
      },
    },
  },
});

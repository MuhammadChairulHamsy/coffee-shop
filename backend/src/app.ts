import "dotenv/config";
import "./lib/env.js";
import express, { type Express } from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.js";
import { errorHandler } from "./middlewares/error-handler.js";
import { apiLimiter } from "./middlewares/rate-limit.js";
import { pinoHttp } from "pino-http";
import { logger } from "./lib/logger.js";
import helmet from "helmet";
import { prisma } from "./lib/prisma.js";
import { env } from "./lib/env.js";
import { userRouter } from "./routes/user.route.js";
import { dashboardRoute } from "./routes/dashboard.route.js";
import { router as productRouter } from "./routes/product.route.js";
import { categoryRouter } from "./routes/category.route.js";
import { orderRoutes } from "./routes/order.route.js";
import { promoRouter } from "./routes/promo.route.js";
import { reviewRouter } from "./routes/review.route.js";
import { settingsRouter } from "./routes/setting.route.js";
import { uploadRouter } from "./routes/upload.route.js";
import twoFactorRoutes from "./routes/two-factor.route.js";
import sessionRoutes from "./routes/session.routes.js";
import auditRoutes from "./routes/audit.route.js";
import publicRoutes from "./routes/public.routes.js";

const app: Express = express();

// 1. Request logger (paling awal, agar semua request ter-log)
app.use(pinoHttp({ logger }));

// 2. Security headers
app.use(helmet());

// 3. CORS
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

// 4. Auth handler
app.all("/api/auth/*path", toNodeHandler(auth));

// 5. Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 6. Health check (sebelum rate limit — biar monitoring tidak kena limit)
app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "Ok", db: "connected" });
  } catch {
    res.status(503).json({ status: "error", db: "disconnected" });
  }
});

// 7. Root
app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "🚀 Coffee Shop API is running smoothly!",
  });
});

// 8. Rate limit untuk API
app.use("/api", apiLimiter);

// 9. Routes
app.use("/api/users", userRouter);
app.use("/api/dashboard", dashboardRoute);
app.use("/api/products", productRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/orders", orderRoutes);
app.use("/api/promos", promoRouter);
app.use("/api/reviews", reviewRouter);
app.use("/api/settings", settingsRouter);
app.use("/api/upload", uploadRouter);
app.use("/api/2fa", twoFactorRoutes);
app.use("/api/sessions", sessionRoutes);
app.use("/api/audit-logs", auditRoutes);
app.use("/api/public", publicRoutes);

// 10. Error handler PALING AKHIR
app.use(errorHandler);

const PORT = env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

export default app;

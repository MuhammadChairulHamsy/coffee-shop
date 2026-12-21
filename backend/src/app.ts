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
import { router as productRouter } from "./routes/product.route.js";
import { categoryRouter } from "./routes/category.route.js";
import { promoRouter } from "./routes/promo.route.js";
import { reviewRouter } from "./routes/review.route.js";
import { settingsRouter } from "./routes/settings.route.js";
import { uploadRouter } from "./routes/upload.route.js";

const app: Express = express();

// 1. CORS
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

// 2. Auth handler HARUS sebelum body parser
app.all("/api/auth/*path", toNodeHandler(auth));

// 3. Body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "🚀 Coffee Shop API is running smoothly!",
  });
});

app.use("/api/users", userRouter);
app.use("/api/products", productRouter);
app.use("/api/categories", categoryRouter);
app.use("/api/promos", promoRouter);
app.use("/api/reviews", reviewRouter);
app.use("/api/settings", settingsRouter);
app.use("/api/upload", uploadRouter);

// 4. Error handler PALING AKHIR
app.use(errorHandler);

// 5. Rate Limit
app.use("/api", apiLimiter);

// 6. Request Logger
app.use(pinoHttp({ logger }));

// 7. Security Headers (Helmet)
app.use(helmet());

// 8. Health Check Endpoint
app.get("/health", async (_req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ status: "Ok", db: "connected" });
  } catch {
    res.status(503).json({ status: "error", db: "disconnected" });
  }
});

const PORT = env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

export default app;

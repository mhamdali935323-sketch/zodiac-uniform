import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import catalogRoutes from "./routes/catalog.routes.js";
import healthRoutes from "./routes/health.routes.js";
import { errorHandler } from "./middleware/error-handler.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: process.env.CLIENT_URL || "http://localhost:5173",
      credentials: true,
    }),
  );
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

  app.use("/api/health", healthRoutes);
  app.use("/api/catalog", catalogRoutes);

  app.use((req, res) => {
    res.status(404).json({
      message: "Route not found",
      path: req.originalUrl,
    });
  });

  app.use(errorHandler);

  return app;
}

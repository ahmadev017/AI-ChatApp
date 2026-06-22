import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import chatRoutes from "./routes/chat.routes.js";
import healthRoutes from "./routes/health.routes.js";

const app = express();

// Configure CORS with explicit options to ensure preflight (OPTIONS)
const corsOptions = {
	origin: env.clientOrigin,
	methods: ["GET", "POST", "OPTIONS"],
	allowedHeaders: ["Content-Type", "Authorization"],
	credentials: true
};
app.use(cors(corsOptions));
// Ensure OPTIONS preflight requests are handled with the same CORS options
// Use a wildcard path that is accepted by the path-to-regexp parser
// No explicit OPTIONS route needed because the `cors` middleware handles preflight requests.
app.use(express.json({ limit: "1mb" }));

app.use("/health", healthRoutes);
app.use("/chat", chatRoutes);

export default app;

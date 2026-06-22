import express from "express";
import cors from "cors";
import { env } from "./config/env.js";
import chatRoutes from "./routes/chat.routes.js";
import healthRoutes from "./routes/health.routes.js";

const app = express();

// Configure CORS with explicit options to ensure preflight (OPTIONS)
// Allow multiple origins separated by commas in CLIENT_ORIGIN, and tolerate trailing slashes.
const rawOrigins = (env.clientOrigin || "").split(",").map((s) => s.trim()).filter(Boolean);
const allowedOrigins = rawOrigins.map((o) => o.replace(/\/+$/, ""));

const corsOptions = {
	origin: (origin, cb) => {
		// Allow non-browser requests (curl, server-to-server) which have no Origin header
		if (!origin) return cb(null, true);
		const normalized = origin.replace(/\/+$/, "");
		if (allowedOrigins.length === 0 || allowedOrigins.includes(normalized)) return cb(null, true);
		return cb(new Error("Not allowed by CORS"));
	},
	methods: ["GET", "POST", "OPTIONS"],
	allowedHeaders: ["Content-Type", "Authorization"],
	credentials: true
};
app.use(cors(corsOptions));
// No explicit OPTIONS route needed because the `cors` middleware handles preflight requests.
app.use(express.json({ limit: "1mb" }));

app.use("/health", healthRoutes);
app.use("/chat", chatRoutes);

export default app;

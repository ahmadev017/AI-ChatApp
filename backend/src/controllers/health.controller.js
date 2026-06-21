import { env } from "../config/env.js";

export function getHealth(_req, res) {
  res.json({ ok: true, model: env.groqModel });
}

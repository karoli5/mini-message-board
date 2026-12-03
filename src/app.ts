import express from "express";
import path from "node:path";
import cors from "cors";

import { router } from "#/routes/messages.ts";
import { errorHandler } from "#/middleware/error-handler.ts";

const app = express();

const port = Number(process.env.PORT) || 3000;

const frontendDist = path.resolve(import.meta.dirname, "../../frontend/dist");

app.set("trust proxy", 1);

app.use(express.json());

app.use("/api", cors({ origin: process.env.CORS_ORIGIN ?? false }));

app.use("/api/messages", router);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "Not Found" });
});

app.use(express.static(frontendDist));

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}/`);
});

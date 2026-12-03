import express from "express";

import { router } from "#/routes/messages.ts";

import { cors } from "#/middleware/cors.ts";
import { errorHandler } from "#/middleware/error-handler.ts";

const app = express();

const port = Number(process.env.PORT) || 3000;

app.set("trust proxy", 1);

app.use(express.json());

app.use("/api", cors);

app.use("/api/messages", router);

app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}/`);
});

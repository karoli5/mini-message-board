import { type Options, rateLimit } from "express-rate-limit";

const options: Partial<Options> = {
  windowMs: 60 * 1000,
  limit: 5,
  message: { error: "Rate limit exceeded." }
};

export const limiter = rateLimit(options);

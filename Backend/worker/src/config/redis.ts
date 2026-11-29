import { Redis } from "ioredis";
import { env } from "./env.js";

export const redisConnection = new Redis({
  host: env.redisHost,
  port: env.redisPort,
  password: env.redisPassword || undefined,
  tls: env.redisTls ? {} : undefined,
  maxRetriesPerRequest: null,
});

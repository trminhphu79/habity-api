import { initializeRoutes } from "./api/routes/index.routes";
import configs from "@configs/env.config";
import { logger } from "@logger/logger";
import { User } from "@models/user.model";
import createServer from "./server";
import { createSequelizeService } from "@services/postgres.service";
import { createRedisService } from "@services/redis.service";

const db = createSequelizeService(configs.db);
const redis = createRedisService(configs.redis);

async function bootstrapApplication() {
  const app = createServer();

  await Promise.all([db.connect([User]), redis.connect()]);
  await db.sync({ alter: true });
  await initializeRoutes(app);

  const [pgOk, rdOk] = await Promise.all([db.health(), redis.health()]);
  console.log("Health:", { postgres: pgOk, redis: rdOk });

  const u = await User.create({ email: "demo@example.com", name: "Demo" });
  console.log("Inserted user:", u.id);

  logger.info("Server starting...");
  logger.warn("Low memory");
  logger.error("Something failed");
  logger.debug("Debugging details");

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
}

async function shutdown() {
  console.log("Shutting down...");
  await Promise.allSettled([db.close(), redis.close()]);
  process.exit(0);
}

bootstrapApplication().catch((err) => {
  console.error("Boot failed:", err);
  process.exit(1);
});

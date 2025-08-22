"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const index_routes_1 = require("./api/routes/index.routes");
const env_config_1 = __importDefault(require("@configs/env.config"));
const logger_1 = require("@logger/logger");
const user_model_1 = require("@models/user.model");
const server_1 = __importDefault(require("./server"));
const postgres_service_1 = require("@services/postgres.service");
const redis_service_1 = require("@services/redis.service");
const db = (0, postgres_service_1.createSequelizeService)(env_config_1.default.db);
const redis = (0, redis_service_1.createRedisService)(env_config_1.default.redis);
async function bootstrapApplication() {
    const app = (0, server_1.default)();
    await Promise.all([db.connect([user_model_1.User]), redis.connect()]);
    await db.sync({ alter: true });
    await (0, index_routes_1.initializeRoutes)(app);
    const [pgOk, rdOk] = await Promise.all([db.health(), redis.health()]);
    console.log("Health:", { postgres: pgOk, redis: rdOk });
    const u = await user_model_1.User.create({ email: "demo@example.com", name: "Demo" });
    console.log("Inserted user:", u.id);
    logger_1.logger.info("Server starting...");
    logger_1.logger.warn("Low memory");
    logger_1.logger.error("Something failed");
    logger_1.logger.debug("Debugging details");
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

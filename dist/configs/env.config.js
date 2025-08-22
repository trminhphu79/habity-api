"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
require("dotenv/config");
function readEnv(name) {
    const v = process.env[name];
    if (!v || v.trim() === '')
        throw new Error(`Missing required env: ${name}`);
    return v;
}
const configs = {
    app: {
        port: Number(process.env.APP_PORT ?? 3000),
        nodeEnv: process.env.NODE_ENV ?? 'development',
    },
    db: {
        host: readEnv('DB_HOST'),
        port: readEnv('DB_PORT'),
        username: readEnv('DB_USERNAME'),
        password: readEnv('DB_PASSWORD'),
        database: readEnv('DB_NAME'),
        ssl: (process.env.DB_SSL ?? 'false').toLowerCase() === 'true'
    },
    redis: {
        host: readEnv('REDIS_HOST'),
        port: readEnv('REDIS_PORT'),
        password: readEnv('REDIS_PASSWORD'),
        db: Number(process.env.REDIS_DB ?? 0)
    }
};
exports.default = configs;

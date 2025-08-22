"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createRedisService = createRedisService;
const ioredis_1 = __importDefault(require("ioredis"));
function createRedisService(cfg) {
    let client = null;
    let connected = false;
    async function connect() {
        if (connected && client)
            return;
        const options = {
            host: cfg.host,
            port: cfg.port,
            password: cfg.password,
            db: cfg.db ?? 0,
            lazyConnect: true,
        };
        client = new ioredis_1.default(options);
        await client.connect();
        connected = true;
    }
    async function health() {
        try {
            if (!client)
                return false;
            const pong = await client.ping();
            return pong === 'PONG';
        }
        catch {
            return false;
        }
    }
    async function close() {
        if (!client)
            return;
        try {
            await client.quit();
        }
        catch {
            await client.disconnect();
        }
        finally {
            client = null;
            connected = false;
        }
    }
    async function get(key) {
        if (!client)
            throw new Error('Redis not connected');
        return client.get(key);
    }
    async function set(key, value, ttlSeconds) {
        if (!client)
            throw new Error('Redis not connected');
        if (ttlSeconds && ttlSeconds > 0) {
            await client.set(key, value, 'EX', ttlSeconds);
        }
        else {
            await client.set(key, value);
        }
    }
    async function del(key) {
        if (!client)
            throw new Error('Redis not connected');
        return client.del(key);
    }
    return {
        connect,
        health,
        close,
        get,
        set,
        del,
        isConnected: () => connected,
        getClient: () => client,
    };
}

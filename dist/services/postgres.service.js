"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSequelizeService = createSequelizeService;
const sequelize_typescript_1 = require("sequelize-typescript");
function createSequelizeService(cfg) {
    let sequelize = null;
    let connected = false;
    async function connect(models = []) {
        if (connected && sequelize)
            return;
        sequelize = new sequelize_typescript_1.Sequelize({
            dialect: 'postgres',
            host: cfg.host,
            port: cfg.port,
            username: cfg.username,
            password: cfg.password,
            database: cfg.database,
            logging: false,
            dialectOptions: cfg.ssl ? { ssl: { require: true, rejectUnauthorized: false } } : undefined,
            models, // array of model classes
            pool: { max: 10, min: 0, idle: 30000 }
        });
        await sequelize.authenticate();
        connected = true;
    }
    async function health() {
        try {
            if (!sequelize)
                return false;
            await sequelize.query('SELECT 1');
            return true;
        }
        catch {
            return false;
        }
    }
    async function close() {
        if (sequelize) {
            await sequelize.close();
            sequelize = null;
            connected = false;
        }
    }
    async function sync(opts = {}) {
        if (!sequelize)
            throw new Error('Sequelize not connected');
        return sequelize.sync(opts);
    }
    const get = () => {
        if (!sequelize)
            throw new Error('Sequelize not connected');
        return sequelize;
    };
    return { connect, health, close, sync, get, isConnected: () => connected };
}

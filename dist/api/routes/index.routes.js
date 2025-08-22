"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.initializeRoutes = void 0;
const user_routes_1 = require("./user.routes");
const initializeRoutes = async (app) => {
    await app.use('/', (0, user_routes_1.usersRouters)());
};
exports.initializeRoutes = initializeRoutes;

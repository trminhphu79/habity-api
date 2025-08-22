"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersRouters = usersRouters;
const express_1 = require("express");
const user_model_1 = require("../../models/user.model");
const logger_1 = require("@logger/logger");
function usersRouters() {
    const router = (0, express_1.Router)();
    router.get("/user", async (_req, res, next) => {
        try {
            logger_1.logger.info("Start get user list...");
            const users = await user_model_1.User.findAll({
                limit: 100,
                order: [["createdAt", "DESC"]],
            });
            logger_1.logger.info("Get user success", users);
            res.json(users);
        }
        catch (e) {
            next(e);
        }
    });
    return router;
}

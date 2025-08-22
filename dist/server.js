"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const createServer = () => {
    const app = (0, express_1.default)();
    const port = process.env.APP_PORT;
    app.listen(port, () => {
        console.log("process.env: ", process?.env);
        console.log("Appliction runninng successfully on port: " + port);
    });
    return app;
};
exports.default = createServer;

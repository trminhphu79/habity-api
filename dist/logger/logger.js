"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.logger = void 0;
const path_1 = __importDefault(require("path"));
const winston_1 = __importDefault(require("winston"));
const winston_daily_rotate_file_1 = __importDefault(require("winston-daily-rotate-file"));
const logDir = path_1.default.resolve(__dirname, "../../logs");
const logFormat = winston_1.default.format.printf(({ level, message, label, timestamp }) => `${timestamp} ${label} ${level}: ${message}`);
exports.logger = winston_1.default.createLogger({
    level: process.env.NODE_ENV === "production" ? "info" : "debug",
    format: winston_1.default.format.combine(winston_1.default.format.label({ label: `[${process.env.NODE_ENV}] LOG` }), winston_1.default.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" })),
    transports: [
        new winston_1.default.transports.Console({
            level: process.env.NODE_ENV === "production" ? "info" : "debug",
            format: winston_1.default.format.combine(winston_1.default.format.colorize({ all: true }), // add colors
            logFormat),
        }),
        new winston_daily_rotate_file_1.default({
            dirname: logDir, // logs folder
            filename: "%DATE%", // e.g. 2025-08-22
            extension: ".log",
            datePattern: "YYYY-MM-DD",
            zippedArchive: false,
            maxSize: "5m", // 5MB max per file
            maxFiles: "14d", // keep 14 days
            auditFile: path_1.default.join(logDir, ".audit.json"),
            format: winston_1.default.format.combine(logFormat),
        }),
    ],
});

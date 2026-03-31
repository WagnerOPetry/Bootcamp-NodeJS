"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const env_1 = require("./config/env");
const Consumer_1 = require("./broker/Consumer");
/**
 * Sobe a API HTTP e também inicia o consumer Kafka.
 */
async function bootstrap() {
    app_1.default.listen(env_1.env.port, "0.0.0.0", () => {
        console.log(`HTTP server rodando em http://localhost:${env_1.env.port}`);
    });
    await (0, Consumer_1.startConsumer)();
}
bootstrap().catch((error) => {
    console.error("Erro ao iniciar node-api-broker:", error);
    process.exit(1);
});

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.env = void 0;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
function required(name) {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Variável obrigatória ausente: ${name}`);
    }
    return value;
}
exports.env = {
    port: Number(process.env.PORT || 3002),
    kafkaClientId: required("KAFKA_CLIENT_ID"),
    kafkaBrokers: required("KAFKA_BROKERS").split(","),
    kafkaGroupId: required("KAFKA_GROUP_ID"),
    kafkaTopicTest: required("KAFKA_TOPIC_TEST"),
    kafkaTopicAvisos: required("KAFKA_TOPIC_AVISOS"),
};

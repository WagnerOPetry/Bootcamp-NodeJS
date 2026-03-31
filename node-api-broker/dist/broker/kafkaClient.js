"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.kafka = void 0;
const kafkajs_1 = require("kafkajs");
const env_1 = require("../config/env");
exports.kafka = new kafkajs_1.Kafka({
    clientId: env_1.env.kafkaClientId,
    brokers: env_1.env.kafkaBrokers,
});

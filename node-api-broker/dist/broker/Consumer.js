"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.startConsumer = startConsumer;
const kafkaClient_1 = require("./kafkaClient");
const env_1 = require("../config/env");
const avisoHandler_1 = require("./handlers/avisoHandler");
const testTopicHandler_1 = require("./handlers/testTopicHandler");
/**
 * Cria e inicia o consumer Kafka.
 */
async function startConsumer() {
    const consumer = kafkaClient_1.kafka.consumer({
        groupId: env_1.env.kafkaGroupId,
    });
    console.log("Conectando consumer ao Kafka...");
    await consumer.connect();
    console.log("Consumer conectado com sucesso.");
    console.log(`Inscrevendo no tópico: ${env_1.env.kafkaTopicTest}`);
    await consumer.subscribe({
        topic: env_1.env.kafkaTopicTest,
        fromBeginning: true,
    });
    console.log(`Inscrevendo no tópico: ${env_1.env.kafkaTopicAvisos}`);
    await consumer.subscribe({
        topic: env_1.env.kafkaTopicAvisos,
        fromBeginning: true,
    });
    console.log("Iniciando consumo das mensagens...");
    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            const payload = {
                topic,
                partition,
                offset: message.offset,
                key: message.key ? message.key.toString() : null,
                value: message.value ? message.value.toString() : null,
            };
            if (topic === env_1.env.kafkaTopicTest) {
                await (0, testTopicHandler_1.handleTestTopicMessage)(payload);
                return;
            }
            if (topic === env_1.env.kafkaTopicAvisos) {
                await (0, avisoHandler_1.handleAvisosMessage)(payload);
                return;
            }
            console.warn("Tópico não tratado:", topic);
        },
    });
}

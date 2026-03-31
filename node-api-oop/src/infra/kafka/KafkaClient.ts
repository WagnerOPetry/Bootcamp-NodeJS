import { Kafka } from "kafkajs";
import { env } from "../../config/env";

//Cliente Kafka compartilhado pela aplicação
export const kafka = new Kafka({
    clientId: env.kafkaClientId,
    brokers: env.kafkaBrokers
});
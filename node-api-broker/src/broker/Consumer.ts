import { kafka } from "./kafkaClient";
import { env } from "../config/env";
import { handleAvisosMessage } from "./handlers/avisoHandler";
import { handleTestTopicMessage } from "./handlers/testTopicHandler";
 
/**
 * Cria e inicia o consumer Kafka.
 */
export async function startConsumer(): Promise<void> {
  const consumer = kafka.consumer({
    groupId: env.kafkaGroupId,
  });
 
  console.log("Conectando consumer ao Kafka...");
  await consumer.connect();
  console.log("Consumer conectado com sucesso.");
 
  console.log(`Inscrevendo no tópico: ${env.kafkaTopicTest}`);
  await consumer.subscribe({
    topic: env.kafkaTopicTest,
    fromBeginning: true,
  });
 
  console.log(`Inscrevendo no tópico: ${env.kafkaTopicAvisos}`);
  await consumer.subscribe({
    topic: env.kafkaTopicAvisos,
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
 
      if (topic === env.kafkaTopicTest) {
        await handleTestTopicMessage(payload);
        return;
      }
 
      if (topic === env.kafkaTopicAvisos) {
        await handleAvisosMessage(payload);
        return;
      }
 
      console.warn("Tópico não tratado:", topic);
    },
  });
}
 
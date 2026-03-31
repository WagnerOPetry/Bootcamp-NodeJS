import { kafka } from "./KafkaClient";
 
/**
 * Producer singleton para evitar múltiplas conexões desnecessárias.
 */
class KafkaProducer {
  private producer = kafka.producer();
  private connected = false;
 
  /**
   * Conecta o producer apenas uma vez.
   */
  async connect(): Promise<void> {
    if (!this.connected) {
      console.log("Conectando producer Kafka...");
      await this.producer.connect();
      this.connected = true;
      console.log("Producer Kafka conectado com sucesso.");
    }
  }
 
  /**
   * Publica mensagem em um tópico.
   */
  async send(topic: string, message: {
    key?: string;
    value: string;
  }): Promise<void> {
    await this.connect();
 
    await this.producer.send({
      topic,
      messages: [
        {
          key: message.key,
          value: message.value,
        },
      ],
    });
  }
}
 
/**
 * Instância única reutilizada pela aplicação inteira.
 */
export const kafkaProducer = new KafkaProducer();
 
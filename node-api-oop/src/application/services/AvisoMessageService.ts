import { env } from "../../config/env";
import { kafkaProducer } from "../../infra/kafka/KafkaProducer";
 
type PublishAvisoDTO = {
  titulo: string;
  mensagem: string;
  autor: string;
  role: "admin" | "user";
};
 
/**
 * Service responsável por publicar mensagens no tópico "avisos".
 *
 * Regra de negócio:
 * - somente usuários com role "admin" podem publicar
 */
export class AvisoMessageService {
  async publicarAviso(data: PublishAvisoDTO): Promise<void> {
    if (data.role !== "admin") {
      throw new Error("Somente administradores podem publicar avisos.");
    }
 
    if (!data.titulo || !data.titulo.trim()) {
      throw new Error("O título do aviso é obrigatório.");
    }
 
    if (!data.mensagem || !data.mensagem.trim()) {
      throw new Error("A mensagem do aviso é obrigatória.");
    }
 
    /**
     * Payload publicado no Kafka.
     * Aqui é interessante colocar metadados úteis para rastreabilidade.
     */
    const payload = {
      titulo: data.titulo,
      mensagem: data.mensagem,
      autor: data.autor,
      role: data.role,
      origem: "node-api-oop",
      dataHora: new Date().toISOString(),
    };
 
    await kafkaProducer.send(env.kafkaTopicAvisos, {
      key: data.autor,
      value: JSON.stringify(payload),
    });
  }
};
 
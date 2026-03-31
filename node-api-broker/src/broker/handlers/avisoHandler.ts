import { sseHub } from "../../realTime/sseHub";
 
/**
 * Handler responsável por processar mensagens do tópico avisos
 * e empurrá-las para os clientes conectados via SSE.
 */
export async function handleAvisosMessage(payload: {
  topic: string;
  partition: number;
  offset: string;
  key: string | null;
  value: string | null;
}): Promise<void> {
  console.log("######################################");
  console.log("Mensagem recebida em avisos");
  console.log("Tópico:", payload.topic);
  console.log("Partição:", payload.partition);
  console.log("Offset:", payload.offset);
  console.log("Key:", payload.key);
  console.log("Value:", payload.value);
  console.log("######################################");
 
  let parsedValue: unknown = payload.value;
 
  try {
    parsedValue = payload.value ? JSON.parse(payload.value) : null;
  } catch {
    // Se não for JSON, mantém texto puro
    parsedValue = payload.value;
  }
 
  // Broadcast em tempo real para os navegadores
  sseHub.broadcast("aviso", {
    topic: payload.topic,
    partition: payload.partition,
    offset: payload.offset,
    key: payload.key,
    value: parsedValue,
    receivedAt: new Date().toISOString(),
  });
};
 
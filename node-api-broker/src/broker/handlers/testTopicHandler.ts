/**
 * Handler responsável por processar mensagens do tópico avisos.
 */
export async function handleTestTopicMessage(payload: {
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
  };
 
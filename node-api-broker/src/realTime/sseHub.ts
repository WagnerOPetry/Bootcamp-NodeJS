import { Response } from "express";
 
/**
 * Estrutura de um cliente conectado via SSE.
 */
type SseClient = {
  id: string;
  response: Response;
};
 
/**
 * Hub simples em memória para armazenar os clientes conectados.
 * Cada cliente mantém uma conexão HTTP aberta.
 */
class SseHub {
  private clients = new Map<string, SseClient>();
 
  /**
   * Registra um cliente SSE.
   */
  addClient(id: string, response: Response): void {
    this.clients.set(id, { id, response });
    console.log(`Cliente SSE conectado: ${id}. Total: ${this.clients.size}`);
  }
 
  /**
   * Remove um cliente SSE quando a conexão é fechada.
   */
  removeClient(id: string): void {
    this.clients.delete(id);
    console.log(`Cliente SSE removido: ${id}. Total: ${this.clients.size}`);
  }
 
  /**
   * Envia um evento nomeado para todos os clientes conectados.
   * O formato segue o padrão SSE: event + data + linha em branco.
   */
  broadcast(eventName: string, payload: unknown): void {
    const data = JSON.stringify(payload);
 
    for (const client of this.clients.values()) {
      client.response.write(`event: ${eventName}\n`);
      client.response.write(`data: ${data}\n\n`);
    }
  }
 
  /**
   * Envia um comentário de keep-alive para evitar timeout em alguns proxies.
   */
  heartbeat(): void {
    for (const client of this.clients.values()) {
      client.response.write(`: keep-alive\n\n`);
    }
  }
 
  getClientCount(): number {
    return this.clients.size;
  }
}
 
export const sseHub = new SseHub();
 
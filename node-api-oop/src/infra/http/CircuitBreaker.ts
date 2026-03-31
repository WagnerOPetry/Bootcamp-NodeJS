/**
 * Estados possíveis do circuit breaker.
 *
 * CLOSED:
 * - funcionamento normal
 * - chamadas são permitidas
 *
 * OPEN:
 * - circuito aberto
 * - chamadas são bloqueadas temporariamente
 *
 * HALF_OPEN:
 * - estado de teste
 * - permite uma nova tentativa para ver se o serviço se recuperou
 */
type CircuitState = "CLOSED" | "OPEN" | "HALF_OPEN";
 
/**
 * Implementação simples de circuit breaker para fins didáticos.
 *
 * Objetivo:
 * - evitar insistir indefinidamente em um serviço remoto que está falhando
 * - reduzir latência e efeito cascata em produção
 */
export class CircuitBreaker {
  private state: CircuitState = "CLOSED";
  private failureCount = 0;
  private lastFailureTime = 0;
 
  constructor(
    private readonly failureThreshold: number,
    private readonly recoveryTimeMs: number
  ) {}
 
  /**
   * Verifica se o circuito está permitindo chamadas.
   */
  canExecute(): boolean {
    if (this.state === "CLOSED") {
      return true;
    }
 
    if (this.state === "OPEN") {
      const now = Date.now();
      const elapsed = now - this.lastFailureTime;
 
      // Após o tempo de recuperação, o circuito entra em HALF_OPEN
      if (elapsed >= this.recoveryTimeMs) {
        this.state = "HALF_OPEN";
        return true;
      }
 
      return false;
    }
 
    // HALF_OPEN permite uma tentativa
    return true;
  }
 
  /**
   * Deve ser chamado quando uma chamada remota foi bem-sucedida.
   */
  onSuccess(): void {
    this.failureCount = 0;
    this.state = "CLOSED";
  }
 
  /**
   * Deve ser chamado quando uma chamada remota falhou.
   */
  onFailure(): void {
    this.failureCount += 1;
    this.lastFailureTime = Date.now();
 
    if (this.failureCount >= this.failureThreshold) {
      this.state = "OPEN";
      return;
    }
 
    if (this.state === "HALF_OPEN") {
      this.state = "OPEN";
    }
  }
 
  /**
   * Apenas para fins de observabilidade e debug.
   */
  getState(): CircuitState {
    return this.state;
  }
 
  getFailureCount(): number {
    return this.failureCount;
  }
};
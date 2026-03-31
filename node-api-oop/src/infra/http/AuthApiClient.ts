import { env } from "../../config/env";
import { CircuitBreaker} from "./CircuitBreaker";
 
/**
 * Formato esperado da resposta do node-api-jwt.
 */
type ValidateTokenSuccessResponse = {
  valid: true;
  user: {
    id: string;
    email: string;
    role: "admin" | "user";
  };
};
 
type ValidateTokenErrorResponse = {
  valid: false;
  message: string;
};
 
type ValidateTokenResponse =
  | ValidateTokenSuccessResponse
  | ValidateTokenErrorResponse;
 
/**
 * Cliente HTTP responsável por conversar com a API de autenticação.
 *
 * Este client centraliza:
 * - URL da API de autenticação
 * - timeout
 * - tratamento de erro
 * - circuit breaker
 */
export class AuthApiClient {
  private readonly circuitBreaker: CircuitBreaker;
 
  constructor() {
    this.circuitBreaker = new CircuitBreaker(
      env.cbFailureThreshold,
      env.cbRecoveryTimeMs
    );
  }
 
  /**
   * Valida o token chamando remotamente o node-api-jwt.
   */
  async validateToken(authHeader: string): Promise<ValidateTokenResponse> {
    // Antes de chamar a API, verificamos se o circuito permite a execução
    if (!this.circuitBreaker.canExecute()) {
      throw new Error("Circuit breaker aberto para a API de autenticação");
    }
 
    const controller = new AbortController();
 
    const timeout = setTimeout(() => {
      controller.abort();
    }, env.authApiTimeoutMs);
 
    try {
      const response = await fetch(`${env.authApiUrl}/auth/validate`, {
        method: "GET",
        headers: {
          Authorization: authHeader,
        },
        signal: controller.signal,
      });
 
      clearTimeout(timeout);
 
      // Se a chamada funcionou do ponto de vista de rede, o circuito pode fechar
      this.circuitBreaker.onSuccess();
 
      const data = (await response.json()) as ValidateTokenResponse;
 
      return data;
    } catch (error) {
      clearTimeout(timeout);
 
      // Como a chamada remota falhou, marcamos falha no circuit breaker
      this.circuitBreaker.onFailure();
 
      throw error;
    }
  }
 
  /**
   * Método auxiliar para mostrar o estado do circuit breaker.
   * Útil em logs e em aula.
   */
  getCircuitBreakerState(): {
    state: string;
    failureCount: number;
  } {
    return {
      state: this.circuitBreaker.getState(),
      failureCount: this.circuitBreaker.getFailureCount(),
    };
  }
}
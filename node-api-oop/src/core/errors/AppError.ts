// Cria uma classe de erro personalizada para a aplicação
export class AppError extends Error {
    // O construtor recebe a mensagem e o status HTTP
    constructor(
      public readonly message: string,
      public readonly statusCode: number = 400
    ) {
      // Chama o construtor da classe Error
      super(message);
    }
  }

  /*

 Por que isso está aqui?  Em vez de lançar erro genérico, lançamos um erro com:

mensagem clara
código HTTP

Exemplo:

usuário não encontrado → 404
e-mail duplicado → 409
dado inválido → 400

*/
import { getMessage } from '../../../src/presentation/controllers/userController';

describe('userController - Testes Unitários', () => {
  it('deve retornar a mensagem com o nome do usuário', () => {
    const name = 'João';
    const result = getMessage(name);
    expect(result).toBe('Olá, João');
  });

  it('deve retornar mensagem para visitante quando o nome não for informado', () => {
    const result = getMessage('');
    expect(result).toBe('Olá, Visitante');
  });
});

export class User {
  constructor(
    public id: string | null,
    public name: string,
    public email: string,
    public passwordHash: string,
    public role: "admin" | "user",
    public active: boolean,
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  atualizar(nome?: string, email?: string, role?: "admin" | "user", active?: boolean): void {
    if (nome !== undefined) this.name = nome;
    if (email !== undefined) this.email = email;
    if (role !== undefined) this.role = role;
    if (active !== undefined) this.active = active;
    this.updatedAt = new Date();
}

  desativar(): void {
    this.active = false;
    this.updatedAt = new Date();
  }

};
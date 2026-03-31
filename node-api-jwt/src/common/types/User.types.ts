import { UserRole } from "../enums/UserRole";

export type User = {
    id: string;
    name: string,
    email: string;
    passwordHash: string;
    role: UserRole;
    ativo: boolean;
}
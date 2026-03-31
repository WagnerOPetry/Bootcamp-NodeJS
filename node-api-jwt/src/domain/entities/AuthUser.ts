import { UserRole } from "../../common/enums/UserRole";

export default class AuthUser {
    constructor(
        public id: string | null,
        public name: string,
        public email: string,
        public passwordHash: string,
        public role: UserRole,
        public active: boolean,
        public createdAt: Date = new Date(),
        public updatedAt: Date = new Date()
    ) {}
}
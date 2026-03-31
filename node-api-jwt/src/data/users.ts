import bcrypt from 'bcrypt';
import { UserRole } from '../common/enums/UserRole';
import { User } from '../common/types/User.types';
import { AuthUserModel } from '../infra/database/mongoose/models/AuthUserModel';

export const users: User[] = [];

export const seedUsers = async () => {
    const adminHash = await bcrypt.hash("admin@123", 12);
    const userHash = await bcrypt.hash("user@123", 12);

    users.length = 0;

    users.push(
        {
            id: "1",
            name: "Tomás",
            email: "admin@bootcamp.com",
            passwordHash: adminHash,
            role: UserRole.ADMIN,
            ativo: true
        },
        {
            id: "2",
            name: "Gabriel",
            email: "user@bootcamp.com",
            passwordHash: userHash,
            role: UserRole.USER,
            ativo: true
        },
    );

    await AuthUserModel.insertMany(users);
}
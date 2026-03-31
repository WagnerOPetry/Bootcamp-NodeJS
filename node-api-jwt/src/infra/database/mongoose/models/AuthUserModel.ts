import mongoose, { Schema } from "mongoose";
import { UserRole } from "../../../../common/enums/UserRole";

interface AuthUserDocument {
    name: string;
    email: string;
    passwordHash: string;
    role: UserRole;
    active: boolean;
    createdAt: Date;
    updatedAt: Date;
}

const authUserSchema = new Schema<AuthUserDocument>({
    name: { type: String, required: true },
    email: { type: String, required: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: Object.values(UserRole), default: UserRole.USER },
    active: { type: Boolean, required: true, default: true }
}, {
    timestamps: true,
    collection: "users"
})

export const AuthUserModel = mongoose.model<AuthUserDocument>("AuthUser", authUserSchema);
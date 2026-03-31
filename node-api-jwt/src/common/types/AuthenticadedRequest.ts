import { Request } from "express";
import { UserRole } from "../enums/UserRole";

export type AuthenticatedRequest = Request & {
  user?: {
    id: string;
    email?: string;
    role?: UserRole;
  };
};
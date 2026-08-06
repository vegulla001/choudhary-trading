import { Request } from "express";
import { Role } from "@prisma/client";

export interface AuthUser {
  id: number;
  username: string;
  email: string;
  role: string;
}

export interface AuthRequest extends Request {
  user?: {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string | null;
    phone: string | null;
    role: Role;
  };
}
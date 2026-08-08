import { createParamDecorator, ExecutionContext, SetMetadata } from "@nestjs/common";
import { AuthRequest } from "../interfaces/auth-user.interface";
import { Role } from "@prisma/client";

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<AuthRequest>();

    return request.user;
  },
);

export const ROLES_KEY = "roles";

export const Roles = (...roles: Role[]) =>
  SetMetadata(ROLES_KEY, roles);
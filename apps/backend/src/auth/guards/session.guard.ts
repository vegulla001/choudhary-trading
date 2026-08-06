import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { AuthService } from "../auth.service";
import { AuthRequest } from "../interfaces/auth-user.interface";

@Injectable()
export class SessionGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthRequest>();

    const token = request.cookies?.session;

    if (!token) {
      throw new UnauthorizedException("Authentication required");
    }

    const user = await this.authService.validateSession(token);

    request.user = user;

    return true;
  }
}
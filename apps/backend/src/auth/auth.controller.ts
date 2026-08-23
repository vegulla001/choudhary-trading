import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Post,
  Req,
  Res,
  UseGuards,
} from "@nestjs/common";
import { Response } from "express";

import { AuthService } from "./auth.service";
import { RegisterDto, RegisterSchema } from "./dto/register.dto";
import { LoginDto, LoginSchema } from "./dto/login.dto";
import { AuthRequest } from "./interfaces/auth-user.interface";
import { SessionGuard } from "./guards/session.guard";
import { CurrentUser } from "./decorators/roles.decorator.ts";
import { ZodValidationPipe } from "../common/pipes/zod-validation.pipe";
import { ApiBody, ApiTags } from "@nestjs/swagger";

@ApiTags("Authentication")
@Controller("auth")
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post("register")
  @ApiBody({
    schema: {
      type: "object",
      required: [
        "username",
        "email",
        "firstName",
        "phone",
        "password",
      ],
      properties: {
        username: {
          type: "string",
          example: "operator1",
          minLength: 3,
          maxLength: 30,
        },

        email: {
          type: "string",
          format: "email",
          example: "operator@example.com",
        },

        firstName: {
          type: "string",
          example: "John",
          minLength: 2,
          maxLength: 50,
        },

        lastName: {
          type: "string",
          example: "Doe",
          maxLength: 50,
        },

        phone: {
          type: "string",
          example: "9876543210",
          minLength: 10,
          maxLength: 10,
        },

        password: {
          type: "string",
          format: "password",
          example: "Password123",
          minLength: 8,
          maxLength: 100,
        },
      },
    },
  })
  async register(
    @Body(
      new ZodValidationPipe(RegisterSchema),
    )
    dto: RegisterDto,
  ) {
    return this.authService.register(dto);
  }

  @Post("login")
  @HttpCode(HttpStatus.OK)
  @ApiBody({
    schema: {
      type: "object",
      required: ["email", "password"],
      properties: {
        email: {
          type: "string",
          format: 'email',
          example: "admin@abc.com",
        },
        password: {
          type: "string",
          format: "password",
          example: "Password123",
        },
      },
    },
  })
  async login(
    @Body(
      new ZodValidationPipe(LoginSchema),
    )
    dto: LoginDto,

    @Res({ passthrough: true })
    res: Response,
  ) {
    const result =
      await this.authService.login(dto);

    res.cookie("session", result.sessionId, {
      httpOnly: true,
      secure:
        process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge:
        7 * 24 * 60 * 60 * 1000,
    });

    return {
      message: result.message,
      sessionId: result.sessionId,
      user: result.user,
    };
  }

  @Get("me")
  @UseGuards(SessionGuard)
  me(@CurrentUser() user: AuthRequest["user"]) {
    return user;
  }

  @Post("logout")
  @UseGuards(SessionGuard)
  @HttpCode(HttpStatus.OK)
  async logout(
    @Req() req: AuthRequest,
    @Res({ passthrough: true }) res: Response,
  ) {
    await this.authService.logout(req.cookies.session);

    res.clearCookie("session");

    return {
      message: "Logged out successfully",
    };
  }
}
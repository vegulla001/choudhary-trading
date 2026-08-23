import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import * as bcrypt from "bcrypt";
import { randomUUID } from "crypto";

import { PrismaService } from "../prisma/prisma.service";
import { RegisterDto } from "./dto/register.dto";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Register a new user
   */
  async register(dto: RegisterDto) {
    const existingUser = await this.prisma.user.findFirst({
      where: {
        OR: [
          { username: dto.username },
          { email: dto.email },
          { phone: dto.phone },
        ],
      },
    });

    if (existingUser) {
      if (existingUser.username === dto.username) {
        throw new ConflictException("Username already exists");
      }

      if (existingUser.email === dto.email) {
        throw new ConflictException("Email already exists");
      }

      if (existingUser.phone === dto.phone) {
        throw new ConflictException("Phone number already exists");
      }
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);

    const user = await this.prisma.user.create({
      data: {
        username: dto.username,
        firstName: dto.firstName,
        lastName: dto.lastName,
        email: dto.email,
        phone: dto.phone,
        passwordHash,
      },
      select: {
        id: true,
        username: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        role: true,
        createdAt: true,
      },
    });

    return {
      message: "Registration successful",
      user,
    };
  }

  /**
   * Login user
   */
  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        email: dto.email,
      },
    });

    if (!user) {
      throw new UnauthorizedException("Invalid email or password");
    }

    if (!user.isActive) {
      throw new UnauthorizedException("Account is disabled");
    }

    const validPassword = await bcrypt.compare(
      dto.password,
      user.passwordHash,
    );

    if (!validPassword) {
      throw new UnauthorizedException("Invalid email or password");
    }

    const token = randomUUID();

    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7);

    await this.prisma.session.create({
      data: {
        token,
        userId: user.id,
        expiresAt,
      },
    });

    return {
      message: "Login successful",
      sessionId: token,
      user: {
        id: user.id,
        username: user.username,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        role: user.role,
      },
    };
  }

    /**
    * Validate a session token
    */
    async validateSession(token: string) {
        const session = await this.prisma.session.findUnique({
            where: {
            token,
            },
            include: {
            user: true,
            },
        });

        if (!session) {
            throw new UnauthorizedException("Invalid session");
        }

        if (session.expiresAt < new Date()) {
            await this.prisma.session.delete({
            where: {
                id: session.id,
            },
            });

            throw new UnauthorizedException("Session expired");
        }

        return session.user;
    }

    /**
     * Get current logged in user
     */
    async getCurrentUser(token: string) {
        const user = await this.validateSession(token);

        return {
            id: user.id,
            username: user.username,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            phone: user.phone,
            role: user.role,
        };
    }

    /**
     * Logout
     */
    async logout(token: string) {
        const session = await this.prisma.session.findUnique({
            where: {
            token,
            },
        });

        if (!session) {
            return {
            message: "Already logged out",
            };
        }

        await this.prisma.session.delete({
            where: {
            token,
            },
        });

        return {
            message: "Logout successful",
        };
    }

    /**
     * Remove expired sessions
     */
    async clearExpiredSessions() {
        return this.prisma.session.deleteMany({
            where: {
            expiresAt: {
                lt: new Date(),
            },
            },
        });
    }
}
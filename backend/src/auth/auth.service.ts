import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import * as bcrypt from "bcryptjs";
import { AppException } from "../common/errors/app-exception";
import { UsersRepository } from "../users/users.repository";
import { UsersService } from "../users/users.service";

@Injectable()
export class AuthService {
  constructor(
    private readonly usersRepository: UsersRepository,
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async login(email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const user = await this.usersRepository.findByEmail(normalizedEmail);

    if (!user) {
      throw new AppException(401, "INVALID_CREDENTIALS", {
        message: "Invalid email or password.",
        domain: "auth",
        kind: "auth",
        severity: "warn",
      });
    }

    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      throw new AppException(401, "INVALID_CREDENTIALS", {
        message: "Invalid email or password.",
        domain: "auth",
        kind: "auth",
        severity: "warn",
      });
    }

    const token = await this.jwtService.signAsync({ userId: user.id }, { expiresIn: "1d" });

    return {
      accessToken: token,
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }

  async getMe(userId: string) {
    const user = await this.usersRepository.findById(userId);
    if (!user) {
      throw new AppException(401, "INVALID_TOKEN", {
        message: "Invalid or expired token.",
        domain: "auth",
        kind: "auth",
        severity: "warn",
      });
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
    };
  }

  async registerAndLogin(name: string, email: string, password: string) {
    const created = await this.usersService.createUserRecord({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      plainPassword: password,
    });

    const token = await this.jwtService.signAsync({ userId: created.id }, { expiresIn: "1d" });

    return {
      accessToken: token,
      token,
      user: {
        id: created.id,
        name: created.name,
        email: created.email,
      },
    };
  }
}

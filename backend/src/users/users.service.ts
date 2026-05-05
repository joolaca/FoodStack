import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcryptjs";
import { AppException } from "../common/errors/app-exception";
import { UsersRepository } from "./users.repository";
import { CreateUserDbParams, CreateUserInput } from "./users.types";

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  findByEmail(email: string) {
    return this.usersRepository.findByEmail(email);
  }

  findById(id: string) {
    return this.usersRepository.findById(id);
  }

  async getById(id: string) {
    const user = await this.usersRepository.findById(id);
    if (!user) {
      throw new AppException(404, "USER_NOT_FOUND", {
        message: "User not found.",
        domain: "users",
        kind: "system",
        severity: "warn",
        params: { userId: id },
        context: { operation: "getById" },
      });
    }
    return user;
  }

  async buildCreateUserData(input: CreateUserInput): Promise<CreateUserDbParams> {
    return {
      name: input.name.trim(),
      email: input.email.trim().toLowerCase(),
      passwordHash: await bcrypt.hash(input.plainPassword, 10),
    };
  }

  async createUserRecord(input: CreateUserInput) {
    const normalizedEmail = input.email.trim().toLowerCase();
    const exists = await this.usersRepository.existsByEmail(normalizedEmail);
    if (exists) {
      throw new AppException(409, "EMAIL_ALREADY_IN_USE", {
        message: "Email already in use.",
        domain: "users",
        kind: "business",
        severity: "warn",
      });
    }

    const prepared = await this.buildCreateUserData({ ...input, email: normalizedEmail });
    return this.usersRepository.createUser(prepared);
  }

  async deleteUserById(userId: string) {
    const res = await this.usersRepository.deleteById(userId);
    return { deleted: res.affected || 0 };
  }
}

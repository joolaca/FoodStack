import { Injectable } from "@nestjs/common";
import { UsersFactory } from "./users.factory";
import { UsersService } from "./users.service";
import { CreateUserOverrides } from "./users.types";

@Injectable()
export class UsersBuilderService {
  constructor(
    private readonly usersService: UsersService,
    private readonly usersFactory: UsersFactory,
  ) {}

  async createTestUser(overrides: CreateUserOverrides = {}) {
    const input = this.usersFactory.buildCreateUserInput(overrides);
    return this.usersService.createUserRecord(input);
  }

  async deleteUserById(userId: string) {
    return this.usersService.deleteUserById(userId);
  }
}

import { Injectable } from "@nestjs/common";
import { CreateUserInput, CreateUserOverrides } from "./users.types";

@Injectable()
export class UsersFactory {
  private sequence = 0;

  private nextSequence() {
    this.sequence += 1;
    return this.sequence;
  }

  private generateName() {
    const seq = this.nextSequence();
    return `Test User ${seq}`;
  }

  private generateEmail() {
    const seq = this.sequence || this.nextSequence();
    return `testuser${seq}@example.com`;
  }

  private generatePassword() {
    return "password123";
  }

  buildCreateUserInput(overrides: CreateUserOverrides = {}): CreateUserInput {
    const generatedName = overrides.name ?? this.generateName();
    const generatedEmail = overrides.email ?? this.generateEmail();

    return {
      name: generatedName,
      email: generatedEmail,
      plainPassword: overrides.plainPassword ?? this.generatePassword(),
    };
  }
}

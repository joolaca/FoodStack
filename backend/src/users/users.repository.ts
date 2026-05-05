import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { UserEntity } from "./users.entity";
import { CreateUserDbParams } from "./users.types";

@Injectable()
export class UsersRepository {
  constructor(
    @InjectRepository(UserEntity)
    private readonly usersOrmRepository: Repository<UserEntity>,
  ) {}

  findByEmail(email: string) {
    return this.usersOrmRepository.findOne({ where: { email: email.toLowerCase() } });
  }

  findById(userId: string) {
    return this.usersOrmRepository.findOne({ where: { id: userId } });
  }

  async existsByEmail(email: string, excludeUserId?: string) {
    const normalizedEmail = email.toLowerCase();
    const user = await this.usersOrmRepository.findOne({ where: { email: normalizedEmail } });
    if (!user) {
      return false;
    }
    if (excludeUserId && user.id === excludeUserId) {
      return false;
    }
    return true;
  }

  async createUser(params: CreateUserDbParams) {
    const entity = this.usersOrmRepository.create({
      name: params.name,
      email: params.email,
      passwordHash: params.passwordHash,
    });
    return this.usersOrmRepository.save(entity);
  }

  async deleteById(userId: string) {
    return this.usersOrmRepository.delete({ id: userId });
  }
}

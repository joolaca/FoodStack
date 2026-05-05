import { Repository } from "typeorm";
import { UserEntity } from "./users.entity";
import { CreateUserDbParams } from "./users.types";
export declare class UsersRepository {
    private readonly usersOrmRepository;
    constructor(usersOrmRepository: Repository<UserEntity>);
    findByEmail(email: string): Promise<UserEntity>;
    findById(userId: string): Promise<UserEntity>;
    existsByEmail(email: string, excludeUserId?: string): Promise<boolean>;
    createUser(params: CreateUserDbParams): Promise<UserEntity>;
    deleteById(userId: string): Promise<import("typeorm").DeleteResult>;
}

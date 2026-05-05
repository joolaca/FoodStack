import { UsersRepository } from "./users.repository";
import { CreateUserDbParams, CreateUserInput } from "./users.types";
export declare class UsersService {
    private readonly usersRepository;
    constructor(usersRepository: UsersRepository);
    findByEmail(email: string): Promise<import("./users.entity").UserEntity>;
    findById(id: string): Promise<import("./users.entity").UserEntity>;
    getById(id: string): Promise<import("./users.entity").UserEntity>;
    buildCreateUserData(input: CreateUserInput): Promise<CreateUserDbParams>;
    createUserRecord(input: CreateUserInput): Promise<import("./users.entity").UserEntity>;
    deleteUserById(userId: string): Promise<{
        deleted: number;
    }>;
}

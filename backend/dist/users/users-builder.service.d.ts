import { UsersFactory } from "./users.factory";
import { UsersService } from "./users.service";
import { CreateUserOverrides } from "./users.types";
export declare class UsersBuilderService {
    private readonly usersService;
    private readonly usersFactory;
    constructor(usersService: UsersService, usersFactory: UsersFactory);
    createTestUser(overrides?: CreateUserOverrides): Promise<import("./users.entity").UserEntity>;
    deleteUserById(userId: string): Promise<{
        deleted: number;
    }>;
}

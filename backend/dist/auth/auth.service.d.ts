import { JwtService } from "@nestjs/jwt";
import { UsersRepository } from "../users/users.repository";
import { UsersService } from "../users/users.service";
export declare class AuthService {
    private readonly usersRepository;
    private readonly usersService;
    private readonly jwtService;
    constructor(usersRepository: UsersRepository, usersService: UsersService, jwtService: JwtService);
    login(email: string, password: string): Promise<{
        accessToken: string;
        token: string;
        user: {
            id: string;
            name: string;
            email: string;
        };
    }>;
    getMe(userId: string): Promise<{
        id: string;
        name: string;
        email: string;
    }>;
    registerAndLogin(name: string, email: string, password: string): Promise<{
        accessToken: string;
        token: string;
        user: {
            id: string;
            name: string;
            email: string;
        };
    }>;
}

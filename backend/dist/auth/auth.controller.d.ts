import { LoginDto } from "./dto/login.dto";
import { RegisterDto } from "./dto/register.dto";
import { AuthService } from "./auth.service";
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(body: LoginDto): Promise<{
        accessToken: string;
        token: string;
        user: {
            id: string;
            name: string;
            email: string;
        };
    }>;
    register(body: RegisterDto): Promise<{
        accessToken: string;
        token: string;
        user: {
            id: string;
            name: string;
            email: string;
        };
    }>;
    whoAmI(user: {
        userId: string;
    }): Promise<{
        id: string;
        name: string;
        email: string;
    }>;
}

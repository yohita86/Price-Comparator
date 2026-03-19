import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        user: import("../../entities/user.entity").User;
        company: import("../../entities/company.entity").Company;
    }>;
    login(dto: LoginDto): Promise<{
        token: string;
    }>;
}

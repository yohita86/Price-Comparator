import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from '../../entities/user.entity';
import { Company } from '../../entities/company.entity';
import { UserCompany } from '../../entities/user-company.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
export declare class AuthService {
    private readonly userRepository;
    private readonly companyRepository;
    private readonly userCompanyRepository;
    private readonly jwtService;
    constructor(userRepository: Repository<User>, companyRepository: Repository<Company>, userCompanyRepository: Repository<UserCompany>, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        user: User;
        company: Company;
    }>;
    login(dto: LoginDto): Promise<{
        token: string;
    }>;
}

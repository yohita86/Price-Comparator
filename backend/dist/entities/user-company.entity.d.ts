import { User } from './user.entity';
import { Company } from './company.entity';
export declare enum Role {
    ADMIN = "ADMIN",
    USER = "USER"
}
export declare class UserCompany {
    id: string;
    userId: string;
    companyId: string;
    role: Role;
    user: User;
    company: Company;
}

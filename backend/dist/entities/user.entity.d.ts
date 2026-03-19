import { UserCompany } from './user-company.entity';
export declare class User {
    id: string;
    email: string;
    password: string;
    createdAt: Date;
    userCompanies: UserCompany[];
}

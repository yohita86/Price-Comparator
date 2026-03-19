import { Repository } from 'typeorm';
import { Company } from '../../entities/company.entity';
export declare class CompaniesService {
    private readonly companyRepository;
    constructor(companyRepository: Repository<Company>);
    findById(id: string): Promise<Company>;
    create(name: string): Promise<Company>;
}

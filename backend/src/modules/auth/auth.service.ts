import { Injectable, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

import { User } from '../../entities/user.entity';
import { Company } from '../../entities/company.entity';
import { UserCompany, Role } from '../../entities/user-company.entity';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(Company)
    private readonly companyRepository: Repository<Company>,
    @InjectRepository(UserCompany)
    private readonly userCompanyRepository: Repository<UserCompany>,
    private readonly jwtService: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const existing = await this.userRepository.findOne({ where: { email: dto.email } });
    if (existing) throw new BadRequestException('Email ya registrado');

    const user = this.userRepository.create({
      email: dto.email,
      password: await bcrypt.hash(dto.password, 10),
    });
    await this.userRepository.save(user);

    const company = this.companyRepository.create({ name: dto.companyName });
    await this.companyRepository.save(company);

    const userCompany = this.userCompanyRepository.create({
      userId: user.id,
      companyId: company.id,
      role: Role.ADMIN,
    });
    await this.userCompanyRepository.save(userCompany);

    return { user, company };
  }

  async login(dto: LoginDto) {
    const user = await this.userRepository.findOne({ where: { email: dto.email } });
    if (!user) throw new UnauthorizedException('Credenciales inválidas');

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Credenciales inválidas');

    const userCompany = await this.userCompanyRepository.findOne({ where: { userId: user.id } });
    const companyId = userCompany?.companyId;

    const payload = { sub: user.id, email: user.email, companyId };
    const token = this.jwtService.sign(payload);
    return { token };
  }
}

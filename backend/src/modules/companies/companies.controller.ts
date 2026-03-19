import { Controller, Get, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/user.decorator';
import { CompaniesService } from './companies.service';

@Controller('companies')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @UseGuards(JwtAuthGuard)
  @Get('me')
  async getMyCompany(@CurrentUser() user: any) {
    // En esta versión básica asumimos que el usuario pertenece a una compañía.
    return this.companiesService.findById(user.companyId);
  }
}

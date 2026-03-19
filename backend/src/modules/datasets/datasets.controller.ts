import { Controller, Get, Post, Param, Body, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/user.decorator';
import { DatasetsService } from './datasets.service';

@Controller('datasets')
export class DatasetsController {
  constructor(private readonly datasetsService: DatasetsService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@CurrentUser() user: any) {
    return this.datasetsService.listByCompany(user.companyId);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@CurrentUser() user: any, @Body() body: { name: string; fileUploadId: string }) {
    return this.datasetsService.create(user.companyId, body.fileUploadId, body.name);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/parse')
  async parse(@CurrentUser() user: any, @Param('id') id: string) {
    return this.datasetsService.parseDataset(user.companyId, id);
  }
}

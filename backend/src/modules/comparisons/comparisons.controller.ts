import { Controller, Post, Get, Body, Param, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/user.decorator';
import { ComparisonsService } from './comparisons.service';

@Controller('comparisons')
export class ComparisonsController {
  constructor(private readonly comparisonsService: ComparisonsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async create(
    @CurrentUser() user: any,
    @Body() body: { baseDatasetId: string; targetDatasetId: string; threshold?: number },
  ) {
    return this.comparisonsService.create(user.companyId, body.baseDatasetId, body.targetDatasetId, body.threshold);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  async get(@CurrentUser() user: any, @Param('id') id: string) {
    return this.comparisonsService.getById(user.companyId, id);
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id/results')
  async results(@CurrentUser() user: any, @Param('id') id: string) {
    return this.comparisonsService.getResults(user.companyId, id);
  }
}

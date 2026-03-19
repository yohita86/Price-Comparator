import { Controller, Get, Post, UseGuards, UploadedFile, UseInterceptors, Req } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../auth/user.decorator';
import { FilesService } from './files.service';
import { FileType } from '../../entities/file-upload.entity';

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async list(@CurrentUser() user: any) {
    return this.filesService.listByCompany(user.companyId);
  }

  @UseGuards(JwtAuthGuard)
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(@UploadedFile() file: any, @CurrentUser() user: any) {
    const ext = file.originalname?.split('.').pop()?.toLowerCase() ?? '';
    const type = ext === 'pdf' ? FileType.PDF : FileType.EXCEL;
    const path = file.path || '';

    return this.filesService.create(user.companyId, file.originalname, type, path);
  }
}

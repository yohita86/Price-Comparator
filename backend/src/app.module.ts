import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { typeOrmConfig } from './config/typeorm.config';
import { AuthModule } from './modules/auth/auth.module';
import { CompaniesModule } from './modules/companies/companies.module';
import { FilesModule } from './modules/files/files.module';
import { DatasetsModule } from './modules/datasets/datasets.module';
import { ComparisonsModule } from './modules/comparisons/comparisons.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot(typeOrmConfig),
    AuthModule,
    CompaniesModule,
    FilesModule,
    DatasetsModule,
    ComparisonsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}

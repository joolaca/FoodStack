import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { ErrorLogEntity } from "./error-log.entity";
import { ErrorReportingService } from "./error-reporting.service";

@Module({
  imports: [TypeOrmModule.forFeature([ErrorLogEntity])],
  providers: [ErrorReportingService],
  exports: [ErrorReportingService],
})
export class ErrorsModule {}

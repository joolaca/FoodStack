import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ErrorLogEntity } from "./error-log.entity";

@Injectable()
export class ErrorReportingService {
  constructor(
    @InjectRepository(ErrorLogEntity)
    private readonly errorLogsRepository: Repository<ErrorLogEntity>,
  ) {}

  async report(exception: any, payload: { path?: string; method?: string; actorUserId?: string | null; stack?: string; requestBody?: Record<string, any> | null }) {
    try {
      await this.errorLogsRepository.save({
        path: payload.path ?? null,
        method: payload.method ?? null,
        actorUserId: payload.actorUserId ?? null,
        message: exception?.message ?? "Internal error",
        stack: payload.stack ?? null,
        requestBody: payload.requestBody ?? null,
      });
    } catch (err) {
      console.error("Failed to persist error log", err);
    }
  }
}

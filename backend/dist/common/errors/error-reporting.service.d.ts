import { Repository } from "typeorm";
import { ErrorLogEntity } from "./error-log.entity";
export declare class ErrorReportingService {
    private readonly errorLogsRepository;
    constructor(errorLogsRepository: Repository<ErrorLogEntity>);
    report(exception: any, payload: {
        path?: string;
        method?: string;
        actorUserId?: string | null;
        stack?: string;
        requestBody?: Record<string, any> | null;
    }): Promise<void>;
}

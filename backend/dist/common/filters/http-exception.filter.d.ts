import { ArgumentsHost, ExceptionFilter } from "@nestjs/common";
import { ErrorReportingService } from "../errors/error-reporting.service";
export declare class GlobalHttpExceptionFilter implements ExceptionFilter {
    private readonly errorReportingService;
    constructor(errorReportingService: ErrorReportingService);
    catch(exception: any, host: ArgumentsHost): Promise<void>;
}

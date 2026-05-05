"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalHttpExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const error_reporting_service_1 = require("../errors/error-reporting.service");
const sanitize_sensitive_fields_util_1 = require("../utils/sanitize-sensitive-fields.util");
function isProductionEnv() {
    return process.env.NODE_ENV === "production";
}
let GlobalHttpExceptionFilter = class GlobalHttpExceptionFilter {
    constructor(errorReportingService) {
        this.errorReportingService = errorReportingService;
    }
    async catch(exception, host) {
        const ctx = host.switchToHttp();
        const req = ctx.getRequest();
        const res = ctx.getResponse();
        const status = exception instanceof common_1.HttpException ? exception.getStatus() : common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        const responseBody = exception instanceof common_1.HttpException ? exception.getResponse() : null;
        let message = exception?.message ?? "Internal error";
        let errorCode;
        let params;
        let context;
        let severity;
        let kind;
        let domain;
        if (typeof responseBody === "string") {
            message = responseBody;
        }
        else if (responseBody && typeof responseBody === "object") {
            const rb = responseBody;
            message = rb.message ?? message;
            errorCode = rb.errorCode;
            params = rb.params;
            context = rb.context;
            severity = rb.severity;
            kind = rb.kind;
            domain = rb.domain;
        }
        const showDebug = !isProductionEnv();
        const stack = showDebug ? exception?.stack : undefined;
        const actorUserId = req?.user?.userId ?? context?.actorUserId ?? null;
        const requestBody = req?.body && typeof req.body === "object" ? (0, sanitize_sensitive_fields_util_1.sanitizeSensitiveFields)(req.body) : null;
        await this.errorReportingService.report(exception, {
            path: req?.url,
            method: req?.method,
            actorUserId,
            stack,
            requestBody,
        });
        res.status(status).json({
            data: null,
            error: {
                statusCode: status,
                errorCode,
                params,
                requestBody: showDebug ? requestBody : undefined,
                context,
                message,
                severity,
                kind,
                domain,
                path: req?.url,
                method: req?.method,
                name: showDebug ? exception?.name : undefined,
                stack: showDebug ? stack : undefined,
            },
            meta: { timestamp: new Date().toISOString() },
        });
    }
};
exports.GlobalHttpExceptionFilter = GlobalHttpExceptionFilter;
exports.GlobalHttpExceptionFilter = GlobalHttpExceptionFilter = __decorate([
    (0, common_1.Catch)(),
    __metadata("design:paramtypes", [error_reporting_service_1.ErrorReportingService])
], GlobalHttpExceptionFilter);
//# sourceMappingURL=http-exception.filter.js.map
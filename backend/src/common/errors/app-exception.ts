import { HttpException } from "@nestjs/common";

type AppExceptionMeta = {
  message?: string;
  params?: Record<string, any>;
  context?: Record<string, any>;
  severity?: "info" | "warn" | "error" | "critical";
  kind?: "business" | "validation" | "auth" | "permission" | "system" | "external";
  domain?: string | null;
};

export class AppException extends HttpException {
  errorCode: string;
  meta: AppExceptionMeta;

  constructor(status: number, errorCode: string, meta: AppExceptionMeta = {}) {
    super(
      {
        errorCode,
        message: meta.message ?? errorCode,
        params: meta.params,
        context: meta.context,
        severity: meta.severity,
        kind: meta.kind,
        domain: meta.domain,
      },
      status,
    );

    this.errorCode = errorCode;
    this.meta = meta;
  }
}

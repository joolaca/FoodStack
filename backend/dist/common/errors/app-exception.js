"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppException = void 0;
const common_1 = require("@nestjs/common");
class AppException extends common_1.HttpException {
    constructor(status, errorCode, meta = {}) {
        super({
            errorCode,
            message: meta.message ?? errorCode,
            params: meta.params,
            context: meta.context,
            severity: meta.severity,
            kind: meta.kind,
            domain: meta.domain,
        }, status);
        this.errorCode = errorCode;
        this.meta = meta;
    }
}
exports.AppException = AppException;
//# sourceMappingURL=app-exception.js.map
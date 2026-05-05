"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sanitizeSensitiveFields = sanitizeSensitiveFields;
const MASK = "***";
const SENSITIVE_KEYS = new Set(["password", "currentPassword", "newPassword", "token", "accessToken", "refreshToken", "authorization"]);
function isPlainObject(value) {
    return !!value && typeof value === "object" && !Array.isArray(value);
}
function sanitizeSensitiveFields(value) {
    if (Array.isArray(value)) {
        return value.map((item) => sanitizeSensitiveFields(item));
    }
    if (!isPlainObject(value)) {
        return value;
    }
    const cloned = {};
    for (const [key, nestedValue] of Object.entries(value)) {
        if (SENSITIVE_KEYS.has(key)) {
            cloned[key] = MASK;
            continue;
        }
        cloned[key] = sanitizeSensitiveFields(nestedValue);
    }
    return cloned;
}
//# sourceMappingURL=sanitize-sensitive-fields.util.js.map
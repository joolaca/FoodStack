"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.envValidationSchema = void 0;
const Joi = require("joi");
exports.envValidationSchema = Joi.object({
    NODE_ENV: Joi.string().valid("development", "test", "production").default("development"),
    PORT: Joi.number().default(5000),
    APP_NAME: Joi.string().default("Mini Food"),
    SWAGGER_TITLE: Joi.string().default("Mini Food API"),
    SWAGGER_DESCRIPTION: Joi.string().default("Mini Food backend OpenAPI documentation"),
    JWT_SECRET: Joi.string().required(),
    POSTGRES_HOST: Joi.string().required(),
    POSTGRES_PORT: Joi.number().default(5432),
    POSTGRES_USER: Joi.string().required(),
    POSTGRES_PASSWORD: Joi.string().required(),
    POSTGRES_DB: Joi.string().required(),
    TYPEORM_SYNC: Joi.string().valid("true", "false").default("true"),
});
//# sourceMappingURL=env.validation.js.map
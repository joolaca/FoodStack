"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const config_1 = require("@nestjs/config");
const app_module_1 = require("./app.module");
const response_wrap_interceptor_1 = require("./common/interceptors/response-wrap.interceptor");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule);
    const configService = app.get(config_1.ConfigService);
    const appName = configService.get("APP_NAME") ?? "Mini Food";
    const swaggerTitle = configService.get("SWAGGER_TITLE") ?? `${appName} API`;
    const swaggerDescription = configService.get("SWAGGER_DESCRIPTION") ?? `${appName} backend OpenAPI documentation`;
    const port = Number(configService.get("PORT") ?? 5000);
    app.enableCors({ origin: true, credentials: true });
    app.useGlobalPipes(new common_1.ValidationPipe({ whitelist: true, transform: true }));
    app.useGlobalInterceptors(new response_wrap_interceptor_1.ResponseWrapInterceptor());
    const swaggerConfig = new swagger_1.DocumentBuilder()
        .setTitle(swaggerTitle)
        .setDescription(swaggerDescription)
        .setVersion("1.0.0")
        .addBearerAuth({ type: "http", scheme: "bearer", bearerFormat: "JWT" }, "access-token")
        .build();
    const document = swagger_1.SwaggerModule.createDocument(app, swaggerConfig);
    swagger_1.SwaggerModule.setup("api", app, document);
    await app.listen(port, "0.0.0.0");
    console.log(`🚀 ${appName} server running on ${port}`);
}
bootstrap();
//# sourceMappingURL=main.js.map
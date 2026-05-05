import { NestFactory } from "@nestjs/core";
import { ValidationPipe } from "@nestjs/common";
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module";
import { ResponseWrapInterceptor } from "./common/interceptors/response-wrap.interceptor";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  const appName = configService.get<string>("APP_NAME") ?? "Mini Food";
  const swaggerTitle = configService.get<string>("SWAGGER_TITLE") ?? `${appName} API`;
  const swaggerDescription =
    configService.get<string>("SWAGGER_DESCRIPTION") ?? `${appName} backend OpenAPI documentation`;
  const port = Number(configService.get<string>("PORT") ?? 5000);

  app.enableCors({ origin: true, credentials: true });
  app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  app.useGlobalInterceptors(new ResponseWrapInterceptor());

  const swaggerConfig = new DocumentBuilder()
    .setTitle(swaggerTitle)
    .setDescription(swaggerDescription)
    .setVersion("1.0.0")
    .addBearerAuth({ type: "http", scheme: "bearer", bearerFormat: "JWT" }, "access-token")
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup("api", app, document);

  await app.listen(port, "0.0.0.0");
  console.log(`🚀 ${appName} server running on ${port}`);
}

bootstrap();

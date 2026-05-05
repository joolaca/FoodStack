import { MiddlewareConsumer, Module, NestModule } from "@nestjs/common";
import { APP_FILTER } from "@nestjs/core";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "./auth/auth.module";
import { UsersModule } from "./users/users.module";
import { RestaurantsModule } from "./restaurants/restaurants.module";
import { OrdersModule } from "./orders/orders.module";
import { RequestLoggerMiddleware } from "./common/middleware/request-logger.middleware";
import { GlobalHttpExceptionFilter } from "./common/filters/http-exception.filter";
import { envValidationSchema } from "./config/env.validation";
import { UserEntity } from "./users/users.entity";
import { RestaurantEntity } from "./restaurants/restaurants.entity";
import { RestaurantMenuItemEntity } from "./restaurants/restaurant-menu-item.entity";
import { OrderEntity } from "./orders/orders.entity";
import { OrderItemEntity } from "./orders/order-item.entity";
import { ErrorLogEntity } from "./common/errors/error-log.entity";
import { ErrorsModule } from "./common/errors/errors.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envValidationSchema,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        type: "postgres",
        host: config.get<string>("POSTGRES_HOST"),
        port: Number(config.get<string>("POSTGRES_PORT") ?? 5432),
        username: config.get<string>("POSTGRES_USER"),
        password: config.get<string>("POSTGRES_PASSWORD"),
        database: config.get<string>("POSTGRES_DB"),
        entities: [
          UserEntity,
          RestaurantEntity,
          RestaurantMenuItemEntity,
          OrderEntity,
          OrderItemEntity,
          ErrorLogEntity,
        ],
        synchronize: String(config.get<string>("TYPEORM_SYNC") ?? "true") === "true",
      }),
    }),
    ErrorsModule,
    UsersModule,
    AuthModule,
    RestaurantsModule,
    OrdersModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: GlobalHttpExceptionFilter,
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestLoggerMiddleware).forRoutes("*");
  }
}

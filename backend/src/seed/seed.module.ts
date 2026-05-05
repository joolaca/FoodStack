import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { envValidationSchema } from "../config/env.validation";
import { UserEntity } from "../users/users.entity";
import { UsersModule } from "../users/users.module";
import { RestaurantEntity } from "../restaurants/restaurants.entity";
import { RestaurantMenuItemEntity } from "../restaurants/restaurant-menu-item.entity";
import { RestaurantsModule } from "../restaurants/restaurants.module";
import { SeedService } from "./seed.service";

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
        entities: [UserEntity, RestaurantEntity, RestaurantMenuItemEntity],
        synchronize: true,
      }),
    }),
    TypeOrmModule.forFeature([
      UserEntity,
      RestaurantEntity,
      RestaurantMenuItemEntity,
    ]),
    UsersModule,
    RestaurantsModule,
  ],
  providers: [SeedService],
})
export class SeedModule {}
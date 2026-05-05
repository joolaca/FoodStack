"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const env_validation_1 = require("../config/env.validation");
const users_entity_1 = require("../users/users.entity");
const users_module_1 = require("../users/users.module");
const restaurants_entity_1 = require("../restaurants/restaurants.entity");
const restaurant_menu_item_entity_1 = require("../restaurants/restaurant-menu-item.entity");
const restaurants_module_1 = require("../restaurants/restaurants.module");
const seed_service_1 = require("./seed.service");
let SeedModule = class SeedModule {
};
exports.SeedModule = SeedModule;
exports.SeedModule = SeedModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                validationSchema: env_validation_1.envValidationSchema,
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: async (config) => ({
                    type: "postgres",
                    host: config.get("POSTGRES_HOST"),
                    port: Number(config.get("POSTGRES_PORT") ?? 5432),
                    username: config.get("POSTGRES_USER"),
                    password: config.get("POSTGRES_PASSWORD"),
                    database: config.get("POSTGRES_DB"),
                    entities: [users_entity_1.UserEntity, restaurants_entity_1.RestaurantEntity, restaurant_menu_item_entity_1.RestaurantMenuItemEntity],
                    synchronize: true,
                }),
            }),
            typeorm_1.TypeOrmModule.forFeature([
                users_entity_1.UserEntity,
                restaurants_entity_1.RestaurantEntity,
                restaurant_menu_item_entity_1.RestaurantMenuItemEntity,
            ]),
            users_module_1.UsersModule,
            restaurants_module_1.RestaurantsModule,
        ],
        providers: [seed_service_1.SeedService],
    })
], SeedModule);
//# sourceMappingURL=seed.module.js.map
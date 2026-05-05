"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const core_1 = require("@nestjs/core");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const restaurants_module_1 = require("./restaurants/restaurants.module");
const orders_module_1 = require("./orders/orders.module");
const request_logger_middleware_1 = require("./common/middleware/request-logger.middleware");
const http_exception_filter_1 = require("./common/filters/http-exception.filter");
const env_validation_1 = require("./config/env.validation");
const users_entity_1 = require("./users/users.entity");
const restaurants_entity_1 = require("./restaurants/restaurants.entity");
const restaurant_menu_item_entity_1 = require("./restaurants/restaurant-menu-item.entity");
const orders_entity_1 = require("./orders/orders.entity");
const order_item_entity_1 = require("./orders/order-item.entity");
const error_log_entity_1 = require("./common/errors/error-log.entity");
const errors_module_1 = require("./common/errors/errors.module");
let AppModule = class AppModule {
    configure(consumer) {
        consumer.apply(request_logger_middleware_1.RequestLoggerMiddleware).forRoutes("*");
    }
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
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
                    entities: [
                        users_entity_1.UserEntity,
                        restaurants_entity_1.RestaurantEntity,
                        restaurant_menu_item_entity_1.RestaurantMenuItemEntity,
                        orders_entity_1.OrderEntity,
                        order_item_entity_1.OrderItemEntity,
                        error_log_entity_1.ErrorLogEntity,
                    ],
                    synchronize: String(config.get("TYPEORM_SYNC") ?? "true") === "true",
                }),
            }),
            errors_module_1.ErrorsModule,
            users_module_1.UsersModule,
            auth_module_1.AuthModule,
            restaurants_module_1.RestaurantsModule,
            orders_module_1.OrdersModule,
        ],
        providers: [
            {
                provide: core_1.APP_FILTER,
                useClass: http_exception_filter_1.GlobalHttpExceptionFilter,
            },
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map
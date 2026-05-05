"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestaurantsModule = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const restaurant_menu_item_entity_1 = require("./restaurant-menu-item.entity");
const restaurants_entity_1 = require("./restaurants.entity");
const restaurants_builder_service_1 = require("./restaurants-builder.service");
const restaurants_controller_1 = require("./restaurants.controller");
const restaurants_factory_1 = require("./restaurants.factory");
const restaurants_repository_1 = require("./restaurants.repository");
const restaurants_service_1 = require("./restaurants.service");
let RestaurantsModule = class RestaurantsModule {
};
exports.RestaurantsModule = RestaurantsModule;
exports.RestaurantsModule = RestaurantsModule = __decorate([
    (0, common_1.Module)({
        imports: [typeorm_1.TypeOrmModule.forFeature([restaurants_entity_1.RestaurantEntity, restaurant_menu_item_entity_1.RestaurantMenuItemEntity])],
        controllers: [restaurants_controller_1.RestaurantsController],
        providers: [restaurants_service_1.RestaurantsService, restaurants_repository_1.RestaurantsRepository, restaurants_factory_1.RestaurantsFactory, restaurants_builder_service_1.RestaurantsBuilderService],
        exports: [restaurants_service_1.RestaurantsService, restaurants_repository_1.RestaurantsRepository, restaurants_factory_1.RestaurantsFactory, restaurants_builder_service_1.RestaurantsBuilderService],
    })
], RestaurantsModule);
//# sourceMappingURL=restaurants.module.js.map
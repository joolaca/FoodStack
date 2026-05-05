"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const restaurants_builder_service_1 = require("../restaurants/restaurants-builder.service");
const restaurant_menu_item_entity_1 = require("../restaurants/restaurant-menu-item.entity");
const restaurants_entity_1 = require("../restaurants/restaurants.entity");
const users_builder_service_1 = require("../users/users-builder.service");
const users_entity_1 = require("../users/users.entity");
let SeedService = SeedService_1 = class SeedService {
    constructor(usersBuilderService, restaurantsBuilderService, usersOrmRepository, restaurantsOrmRepository, restaurantMenuItemsOrmRepository) {
        this.usersBuilderService = usersBuilderService;
        this.restaurantsBuilderService = restaurantsBuilderService;
        this.usersOrmRepository = usersOrmRepository;
        this.restaurantsOrmRepository = restaurantsOrmRepository;
        this.restaurantMenuItemsOrmRepository = restaurantMenuItemsOrmRepository;
        this.logger = new common_1.Logger(SeedService_1.name);
    }
    async clearCollections() {
        await this.restaurantMenuItemsOrmRepository.deleteAll();
        await this.restaurantsOrmRepository.deleteAll();
        await this.usersOrmRepository.deleteAll();
        this.logger.log("Restaurant menu items table cleared.");
        this.logger.log("Restaurants table cleared.");
        this.logger.log("Users table cleared.");
    }
    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    randomFromArray(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }
    randomDescription() {
        const words = [
            "fresh",
            "spicy",
            "grilled",
            "crispy",
            "delicious",
            "homemade",
            "premium",
            "tasty",
            "juicy",
            "classic",
        ];
        const count = this.randomInt(3, 6);
        return Array.from({ length: count })
            .map(() => this.randomFromArray(words))
            .join(" ");
    }
    randomPrice() {
        return this.randomInt(800, 5000);
    }
    async run() {
        await this.clearCollections();
        const createdUsers = [];
        const createdRestaurants = [];
        for (let i = 1; i <= 20; i++) {
            const user = await this.usersBuilderService.createTestUser({
                name: `user${i}`,
                email: `user${i}@example.com`,
                plainPassword: "123",
            });
            createdUsers.push(user);
        }
        for (let i = 1; i <= 10; i++) {
            const menu = [];
            for (let j = 1; j <= 10; j++) {
                menu.push({
                    name: `Food ${i}-${j}`,
                    description: this.randomDescription(),
                    price: this.randomPrice(),
                });
            }
            const restaurant = await this.restaurantsBuilderService.createTestRestaurant({
                name: `Restaurant ${i}`,
                description: this.randomDescription(),
                menu,
            });
            createdRestaurants.push(restaurant);
        }
        return {
            users: { inserted: createdUsers.length },
            restaurants: { inserted: createdRestaurants.length },
        };
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(2, (0, typeorm_1.InjectRepository)(users_entity_1.UserEntity)),
    __param(3, (0, typeorm_1.InjectRepository)(restaurants_entity_1.RestaurantEntity)),
    __param(4, (0, typeorm_1.InjectRepository)(restaurant_menu_item_entity_1.RestaurantMenuItemEntity)),
    __metadata("design:paramtypes", [users_builder_service_1.UsersBuilderService,
        restaurants_builder_service_1.RestaurantsBuilderService,
        typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], SeedService);
//# sourceMappingURL=seed.service.js.map
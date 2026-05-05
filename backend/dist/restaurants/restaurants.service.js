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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestaurantsService = void 0;
const common_1 = require("@nestjs/common");
const app_exception_1 = require("../common/errors/app-exception");
const restaurants_repository_1 = require("./restaurants.repository");
let RestaurantsService = class RestaurantsService {
    constructor(restaurantsRepository) {
        this.restaurantsRepository = restaurantsRepository;
    }
    async getAllRestaurants() {
        return this.restaurantsRepository.findAll();
    }
    async getRestaurantById(restaurantId) {
        const restaurant = await this.restaurantsRepository.findById(restaurantId);
        if (!restaurant) {
            throw new app_exception_1.AppException(404, "RESTAURANT_NOT_FOUND", {
                message: "Restaurant not found.",
                domain: "restaurants",
                kind: "business",
                severity: "warn",
                params: { restaurantId },
                context: { operation: "getRestaurantById" },
            });
        }
        return restaurant;
    }
};
exports.RestaurantsService = RestaurantsService;
exports.RestaurantsService = RestaurantsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [restaurants_repository_1.RestaurantsRepository])
], RestaurantsService);
//# sourceMappingURL=restaurants.service.js.map
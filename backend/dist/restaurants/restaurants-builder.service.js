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
exports.RestaurantsBuilderService = void 0;
const common_1 = require("@nestjs/common");
const restaurants_factory_1 = require("./restaurants.factory");
const restaurants_repository_1 = require("./restaurants.repository");
let RestaurantsBuilderService = class RestaurantsBuilderService {
    constructor(restaurantsRepository, restaurantsFactory) {
        this.restaurantsRepository = restaurantsRepository;
        this.restaurantsFactory = restaurantsFactory;
    }
    async createTestRestaurant(overrides = {}) {
        const input = this.restaurantsFactory.buildCreateRestaurantInput(overrides);
        return this.restaurantsRepository.createRestaurant(input);
    }
};
exports.RestaurantsBuilderService = RestaurantsBuilderService;
exports.RestaurantsBuilderService = RestaurantsBuilderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [restaurants_repository_1.RestaurantsRepository,
        restaurants_factory_1.RestaurantsFactory])
], RestaurantsBuilderService);
//# sourceMappingURL=restaurants-builder.service.js.map
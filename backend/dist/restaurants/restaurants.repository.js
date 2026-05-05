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
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestaurantsRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const restaurant_menu_item_entity_1 = require("./restaurant-menu-item.entity");
const restaurants_entity_1 = require("./restaurants.entity");
let RestaurantsRepository = class RestaurantsRepository {
    constructor(restaurantsOrmRepository, menuItemsOrmRepository) {
        this.restaurantsOrmRepository = restaurantsOrmRepository;
        this.menuItemsOrmRepository = menuItemsOrmRepository;
    }
    findAll() {
        return this.restaurantsOrmRepository.find({ order: { createdAt: "ASC" } });
    }
    findById(restaurantId) {
        return this.restaurantsOrmRepository.findOne({ where: { id: restaurantId } });
    }
    async createRestaurant(input) {
        const restaurant = this.restaurantsOrmRepository.create({
            name: input.name,
            description: input.description ?? "",
            menu: (input.menu ?? []).map((item) => this.menuItemsOrmRepository.create({
                name: item.name,
                description: item.description ?? "",
                price: item.price,
            })),
        });
        return this.restaurantsOrmRepository.save(restaurant);
    }
    async deleteAll() {
        return this.restaurantsOrmRepository.clear();
    }
};
exports.RestaurantsRepository = RestaurantsRepository;
exports.RestaurantsRepository = RestaurantsRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(restaurants_entity_1.RestaurantEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(restaurant_menu_item_entity_1.RestaurantMenuItemEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], RestaurantsRepository);
//# sourceMappingURL=restaurants.repository.js.map
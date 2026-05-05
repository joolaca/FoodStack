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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const app_exception_1 = require("../common/errors/app-exception");
const restaurants_repository_1 = require("../restaurants/restaurants.repository");
const order_status_enum_1 = require("./order-status.enum");
const orders_repository_1 = require("./orders.repository");
let OrdersService = class OrdersService {
    constructor(ordersRepository, restaurantsRepository) {
        this.ordersRepository = ordersRepository;
        this.restaurantsRepository = restaurantsRepository;
    }
    async createOrder(actorUserId, dto) {
        const restaurant = await this.restaurantsRepository.findById(dto.restaurantId);
        if (!restaurant) {
            throw new app_exception_1.AppException(404, "RESTAURANT_NOT_FOUND", {
                message: "Restaurant not found.",
                domain: "orders",
                kind: "business",
                severity: "warn",
            });
        }
        const restaurantMenu = restaurant.menu ?? [];
        const builtItems = [];
        for (const requestedItem of dto.items) {
            const menuItem = restaurantMenu.find((item) => String(item.id) === requestedItem.menuItemId);
            if (!menuItem) {
                throw new app_exception_1.AppException(400, "MENU_ITEM_NOT_FOUND", {
                    message: "Menu item not found.",
                    domain: "orders",
                    kind: "business",
                    severity: "warn",
                    params: {
                        restaurantId: dto.restaurantId,
                        menuItemId: requestedItem.menuItemId,
                    },
                });
            }
            const lineTotal = menuItem.price * requestedItem.quantity;
            builtItems.push({
                menuItemId: requestedItem.menuItemId,
                name: menuItem.name,
                quantity: requestedItem.quantity,
                unitPrice: menuItem.price,
                lineTotal,
            });
        }
        const totalPrice = builtItems.reduce((sum, item) => sum + item.lineTotal, 0);
        return this.ordersRepository.createOrder({
            userId: actorUserId,
            restaurantId: dto.restaurantId,
            items: builtItems,
            totalPrice,
            status: order_status_enum_1.OrderStatus.PENDING,
        });
    }
    async getOrderById(_actorUserId, orderId) {
        const order = await this.ordersRepository.findById(orderId);
        if (!order) {
            throw new app_exception_1.AppException(404, "ORDER_NOT_FOUND", {
                message: "Order not found.",
                domain: "orders",
                kind: "business",
                severity: "warn",
                params: { orderId },
            });
        }
        return order;
    }
    async getOrdersByUserId(actorUserId) {
        return this.ordersRepository.findByUserId(actorUserId);
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [orders_repository_1.OrdersRepository,
        restaurants_repository_1.RestaurantsRepository])
], OrdersService);
//# sourceMappingURL=orders.service.js.map
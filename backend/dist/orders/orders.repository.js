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
exports.OrdersRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_item_entity_1 = require("./order-item.entity");
const order_status_enum_1 = require("./order-status.enum");
const orders_entity_1 = require("./orders.entity");
let OrdersRepository = class OrdersRepository {
    constructor(ordersOrmRepository, orderItemsOrmRepository) {
        this.ordersOrmRepository = ordersOrmRepository;
        this.orderItemsOrmRepository = orderItemsOrmRepository;
    }
    async createOrder(input) {
        const order = this.ordersOrmRepository.create({
            userId: input.userId,
            restaurantId: input.restaurantId,
            totalPrice: input.totalPrice,
            status: input.status ?? order_status_enum_1.OrderStatus.PENDING,
            items: input.items.map((item) => this.orderItemsOrmRepository.create({
                menuItemId: item.menuItemId,
                name: item.name,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
                lineTotal: item.lineTotal,
            })),
        });
        return this.ordersOrmRepository.save(order);
    }
    findById(orderId) {
        return this.ordersOrmRepository.findOne({ where: { id: orderId } });
    }
    findByUserId(userId) {
        return this.ordersOrmRepository.find({ where: { userId }, order: { createdAt: "DESC" } });
    }
};
exports.OrdersRepository = OrdersRepository;
exports.OrdersRepository = OrdersRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(orders_entity_1.OrderEntity)),
    __param(1, (0, typeorm_1.InjectRepository)(order_item_entity_1.OrderItemEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], OrdersRepository);
//# sourceMappingURL=orders.repository.js.map
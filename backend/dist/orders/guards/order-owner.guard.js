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
exports.OrderOwnerGuard = void 0;
const common_1 = require("@nestjs/common");
const app_exception_1 = require("../../common/errors/app-exception");
const orders_repository_1 = require("../orders.repository");
let OrderOwnerGuard = class OrderOwnerGuard {
    constructor(ordersRepository) {
        this.ordersRepository = ordersRepository;
    }
    async canActivate(context) {
        const request = context.switchToHttp().getRequest();
        const actorUserId = request.user?.userId;
        const orderIdParam = request.params.id;
        if (!actorUserId) {
            throw new app_exception_1.AppException(401, "UNAUTHORIZED", {
                message: "Unauthorized.",
                domain: "orders",
                kind: "auth",
                severity: "warn",
            });
        }
        if (typeof orderIdParam !== "string") {
            throw new app_exception_1.AppException(400, "INVALID_ORDER_ID", {
                message: "Invalid order id.",
                domain: "orders",
                kind: "validation",
                severity: "warn",
            });
        }
        const order = await this.ordersRepository.findById(orderIdParam);
        if (!order) {
            throw new app_exception_1.AppException(404, "ORDER_NOT_FOUND", {
                message: "Order not found.",
                domain: "orders",
                kind: "business",
                severity: "warn",
            });
        }
        if (order.userId !== actorUserId) {
            throw new app_exception_1.AppException(403, "ORDER_FORBIDDEN", {
                message: "This order does not belong to the current user.",
                domain: "orders",
                kind: "permission",
                severity: "warn",
            });
        }
        request.order = order;
        return true;
    }
};
exports.OrderOwnerGuard = OrderOwnerGuard;
exports.OrderOwnerGuard = OrderOwnerGuard = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [orders_repository_1.OrdersRepository])
], OrderOwnerGuard);
//# sourceMappingURL=order-owner.guard.js.map
import { Request } from "express";
import { CreateOrderDto } from "./dto/create-order.dto";
import { OrdersService } from "./orders.service";
type AuthenticatedRequest = Request & {
    user?: {
        userId: string;
    };
};
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    createOrder(req: AuthenticatedRequest, dto: CreateOrderDto): Promise<import("./orders.entity").OrderEntity>;
    getMyOrders(req: AuthenticatedRequest): Promise<import("./orders.entity").OrderEntity[]>;
    getOrderById(req: AuthenticatedRequest, id: string): Promise<import("./orders.entity").OrderEntity>;
}
export {};

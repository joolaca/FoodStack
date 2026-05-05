import { Repository } from "typeorm";
import { OrderItemEntity } from "./order-item.entity";
import { OrderStatus } from "./order-status.enum";
import { OrderEntity } from "./orders.entity";
type CreateOrderRepositoryInput = {
    userId: string;
    restaurantId: string;
    items: Array<{
        menuItemId: string;
        name: string;
        quantity: number;
        unitPrice: number;
        lineTotal: number;
    }>;
    totalPrice: number;
    status?: OrderStatus;
};
export declare class OrdersRepository {
    private readonly ordersOrmRepository;
    private readonly orderItemsOrmRepository;
    constructor(ordersOrmRepository: Repository<OrderEntity>, orderItemsOrmRepository: Repository<OrderItemEntity>);
    createOrder(input: CreateOrderRepositoryInput): Promise<OrderEntity>;
    findById(orderId: string): Promise<OrderEntity>;
    findByUserId(userId: string): Promise<OrderEntity[]>;
}
export {};

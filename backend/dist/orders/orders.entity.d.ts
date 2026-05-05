import { OrderStatus } from "./order-status.enum";
import { OrderItemEntity } from "./order-item.entity";
export declare class OrderEntity {
    id: string;
    userId: string;
    restaurantId: string;
    items: OrderItemEntity[];
    status: OrderStatus;
    totalPrice: number;
    createdAt: Date;
    updatedAt: Date;
}

import { OrderEntity } from "./orders.entity";
export declare class OrderItemEntity {
    id: string;
    order: OrderEntity;
    menuItemId: string;
    name: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
}

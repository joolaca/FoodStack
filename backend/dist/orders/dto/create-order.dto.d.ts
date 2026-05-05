declare class CreateOrderItemDto {
    menuItemId: string;
    quantity: number;
}
export declare class CreateOrderDto {
    restaurantId: string;
    items: CreateOrderItemDto[];
}
export {};

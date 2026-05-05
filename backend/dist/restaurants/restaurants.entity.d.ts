import { RestaurantMenuItemEntity } from "./restaurant-menu-item.entity";
export declare class RestaurantEntity {
    id: string;
    name: string;
    description: string;
    menu: RestaurantMenuItemEntity[];
    createdAt: Date;
    updatedAt: Date;
}

import { RestaurantEntity } from "./restaurants.entity";
export declare class RestaurantMenuItemEntity {
    id: string;
    restaurant: RestaurantEntity;
    name: string;
    description: string;
    price: number;
}

import { Repository } from "typeorm";
import { RestaurantMenuItemEntity } from "./restaurant-menu-item.entity";
import { RestaurantEntity } from "./restaurants.entity";
import { CreateRestaurantInput } from "./restaurants.types";
export declare class RestaurantsRepository {
    private readonly restaurantsOrmRepository;
    private readonly menuItemsOrmRepository;
    constructor(restaurantsOrmRepository: Repository<RestaurantEntity>, menuItemsOrmRepository: Repository<RestaurantMenuItemEntity>);
    findAll(): Promise<RestaurantEntity[]>;
    findById(restaurantId: string): Promise<RestaurantEntity>;
    createRestaurant(input: CreateRestaurantInput): Promise<RestaurantEntity>;
    deleteAll(): Promise<void>;
}

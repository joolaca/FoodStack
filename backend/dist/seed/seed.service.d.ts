import { Repository } from "typeorm";
import { RestaurantsBuilderService } from "../restaurants/restaurants-builder.service";
import { RestaurantMenuItemEntity } from "../restaurants/restaurant-menu-item.entity";
import { RestaurantEntity } from "../restaurants/restaurants.entity";
import { UsersBuilderService } from "../users/users-builder.service";
import { UserEntity } from "../users/users.entity";
export declare class SeedService {
    private readonly usersBuilderService;
    private readonly restaurantsBuilderService;
    private readonly usersOrmRepository;
    private readonly restaurantsOrmRepository;
    private readonly restaurantMenuItemsOrmRepository;
    private readonly logger;
    constructor(usersBuilderService: UsersBuilderService, restaurantsBuilderService: RestaurantsBuilderService, usersOrmRepository: Repository<UserEntity>, restaurantsOrmRepository: Repository<RestaurantEntity>, restaurantMenuItemsOrmRepository: Repository<RestaurantMenuItemEntity>);
    clearCollections(): Promise<void>;
    private randomInt;
    private randomFromArray;
    private randomDescription;
    private randomPrice;
    run(): Promise<{
        users: {
            inserted: number;
        };
        restaurants: {
            inserted: number;
        };
    }>;
}

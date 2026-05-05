import { RestaurantsFactory } from "./restaurants.factory";
import { RestaurantsRepository } from "./restaurants.repository";
import { CreateRestaurantOverrides } from "./restaurants.types";
export declare class RestaurantsBuilderService {
    private readonly restaurantsRepository;
    private readonly restaurantsFactory;
    constructor(restaurantsRepository: RestaurantsRepository, restaurantsFactory: RestaurantsFactory);
    createTestRestaurant(overrides?: CreateRestaurantOverrides): Promise<import("./restaurants.entity").RestaurantEntity>;
}

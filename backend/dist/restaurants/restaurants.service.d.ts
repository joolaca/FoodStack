import { RestaurantsRepository } from "./restaurants.repository";
export declare class RestaurantsService {
    private readonly restaurantsRepository;
    constructor(restaurantsRepository: RestaurantsRepository);
    getAllRestaurants(): Promise<import("./restaurants.entity").RestaurantEntity[]>;
    getRestaurantById(restaurantId: string): Promise<import("./restaurants.entity").RestaurantEntity>;
}

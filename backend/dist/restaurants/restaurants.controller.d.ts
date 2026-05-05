import { RestaurantsService } from "./restaurants.service";
export declare class RestaurantsController {
    private readonly restaurantsService;
    constructor(restaurantsService: RestaurantsService);
    getAllRestaurants(): Promise<import("./restaurants.entity").RestaurantEntity[]>;
    getRestaurantById(id: string): Promise<import("./restaurants.entity").RestaurantEntity>;
}

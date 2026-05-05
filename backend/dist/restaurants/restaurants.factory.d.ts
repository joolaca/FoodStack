import { CreateRestaurantInput, CreateRestaurantOverrides } from "./restaurants.types";
export declare class RestaurantsFactory {
    private sequence;
    private nextSequence;
    buildCreateRestaurantInput(overrides?: CreateRestaurantOverrides): CreateRestaurantInput;
}

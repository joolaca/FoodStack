import { Injectable } from "@nestjs/common";
import { AppException } from "../common/errors/app-exception";
import { RestaurantsRepository } from "./restaurants.repository";

@Injectable()
export class RestaurantsService {
  constructor(private readonly restaurantsRepository: RestaurantsRepository) {}

  async getAllRestaurants() {
    return this.restaurantsRepository.findAll();
  }

  async getRestaurantById(restaurantId: string) {
    const restaurant = await this.restaurantsRepository.findById(restaurantId);

    if (!restaurant) {
      throw new AppException(404, "RESTAURANT_NOT_FOUND", {
        message: "Restaurant not found.",
        domain: "restaurants",
        kind: "business",
        severity: "warn",
        params: { restaurantId },
        context: { operation: "getRestaurantById" },
      });
    }

    return restaurant;
  }
}

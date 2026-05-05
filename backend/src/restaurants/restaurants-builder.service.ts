import { Injectable } from "@nestjs/common";
import { RestaurantsFactory } from "./restaurants.factory";
import { RestaurantsRepository } from "./restaurants.repository";
import { CreateRestaurantOverrides } from "./restaurants.types";

@Injectable()
export class RestaurantsBuilderService {
  constructor(
    private readonly restaurantsRepository: RestaurantsRepository,
    private readonly restaurantsFactory: RestaurantsFactory,
  ) {}

  async createTestRestaurant(overrides: CreateRestaurantOverrides = {}) {
    const input = this.restaurantsFactory.buildCreateRestaurantInput(overrides);
    return this.restaurantsRepository.createRestaurant(input);
  }
}

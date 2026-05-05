import { Injectable, Logger } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { RestaurantsBuilderService } from "../restaurants/restaurants-builder.service";
import { RestaurantMenuItemEntity } from "../restaurants/restaurant-menu-item.entity";
import { RestaurantEntity } from "../restaurants/restaurants.entity";
import { UsersBuilderService } from "../users/users-builder.service";
import { UserEntity } from "../users/users.entity";

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(
      private readonly usersBuilderService: UsersBuilderService,
      private readonly restaurantsBuilderService: RestaurantsBuilderService,
      @InjectRepository(UserEntity)
      private readonly usersOrmRepository: Repository<UserEntity>,
      @InjectRepository(RestaurantEntity)
      private readonly restaurantsOrmRepository: Repository<RestaurantEntity>,
      @InjectRepository(RestaurantMenuItemEntity)
      private readonly restaurantMenuItemsOrmRepository: Repository<RestaurantMenuItemEntity>,
  ) {}

  async clearCollections() {
    await this.restaurantMenuItemsOrmRepository.deleteAll();
    await this.restaurantsOrmRepository.deleteAll();
    await this.usersOrmRepository.deleteAll();

    this.logger.log("Restaurant menu items table cleared.");
    this.logger.log("Restaurants table cleared.");
    this.logger.log("Users table cleared.");
  }

  private randomInt(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private randomFromArray<T>(arr: T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  private randomDescription() {
    const words = [
      "fresh",
      "spicy",
      "grilled",
      "crispy",
      "delicious",
      "homemade",
      "premium",
      "tasty",
      "juicy",
      "classic",
    ];
    const count = this.randomInt(3, 6);

    return Array.from({ length: count })
        .map(() => this.randomFromArray(words))
        .join(" ");
  }

  private randomPrice() {
    return this.randomInt(800, 5000);
  }

  async run() {
    await this.clearCollections();

    const createdUsers = [];
    const createdRestaurants = [];

    for (let i = 1; i <= 20; i++) {
      const user = await this.usersBuilderService.createTestUser({
        name: `user${i}`,
        email: `user${i}@example.com`,
        plainPassword: "123",
      });
      createdUsers.push(user);
    }

    for (let i = 1; i <= 10; i++) {
      const menu = [];
      for (let j = 1; j <= 10; j++) {
        menu.push({
          name: `Food ${i}-${j}`,
          description: this.randomDescription(),
          price: this.randomPrice(),
        });
      }

      const restaurant = await this.restaurantsBuilderService.createTestRestaurant({
        name: `Restaurant ${i}`,
        description: this.randomDescription(),
        menu,
      });
      createdRestaurants.push(restaurant);
    }

    return {
      users: { inserted: createdUsers.length },
      restaurants: { inserted: createdRestaurants.length },
    };
  }
}
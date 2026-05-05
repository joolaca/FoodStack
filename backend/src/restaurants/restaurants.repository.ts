import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { RestaurantMenuItemEntity } from "./restaurant-menu-item.entity";
import { RestaurantEntity } from "./restaurants.entity";
import { CreateRestaurantInput } from "./restaurants.types";

@Injectable()
export class RestaurantsRepository {
  constructor(
    @InjectRepository(RestaurantEntity)
    private readonly restaurantsOrmRepository: Repository<RestaurantEntity>,
    @InjectRepository(RestaurantMenuItemEntity)
    private readonly menuItemsOrmRepository: Repository<RestaurantMenuItemEntity>,
  ) {}

  findAll() {
    return this.restaurantsOrmRepository.find({ order: { createdAt: "ASC" } });
  }

  findById(restaurantId: string) {
    return this.restaurantsOrmRepository.findOne({ where: { id: restaurantId } });
  }

  async createRestaurant(input: CreateRestaurantInput) {
    const restaurant = this.restaurantsOrmRepository.create({
      name: input.name,
      description: input.description ?? "",
      menu: (input.menu ?? []).map((item) =>
        this.menuItemsOrmRepository.create({
          name: item.name,
          description: item.description ?? "",
          price: item.price,
        }),
      ),
    });

    return this.restaurantsOrmRepository.save(restaurant);
  }

  async deleteAll() {
    return this.restaurantsOrmRepository.clear();
  }
}

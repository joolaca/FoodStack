import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RestaurantMenuItemEntity } from "./restaurant-menu-item.entity";
import { RestaurantEntity } from "./restaurants.entity";
import { RestaurantsBuilderService } from "./restaurants-builder.service";
import { RestaurantsController } from "./restaurants.controller";
import { RestaurantsFactory } from "./restaurants.factory";
import { RestaurantsRepository } from "./restaurants.repository";
import { RestaurantsService } from "./restaurants.service";

@Module({
  imports: [TypeOrmModule.forFeature([RestaurantEntity, RestaurantMenuItemEntity])],
  controllers: [RestaurantsController],
  providers: [RestaurantsService, RestaurantsRepository, RestaurantsFactory, RestaurantsBuilderService],
  exports: [RestaurantsService, RestaurantsRepository, RestaurantsFactory, RestaurantsBuilderService],
})
export class RestaurantsModule {}

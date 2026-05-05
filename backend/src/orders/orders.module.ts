import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RestaurantsModule } from "../restaurants/restaurants.module";
import { OrderItemEntity } from "./order-item.entity";
import { OrderOwnerGuard } from "./guards/order-owner.guard";
import { OrderEntity } from "./orders.entity";
import { OrdersController } from "./orders.controller";
import { OrdersRepository } from "./orders.repository";
import { OrdersService } from "./orders.service";

@Module({
  imports: [TypeOrmModule.forFeature([OrderEntity, OrderItemEntity]), RestaurantsModule],
  controllers: [OrdersController],
  providers: [OrdersRepository, OrdersService, OrderOwnerGuard],
  exports: [OrdersRepository, OrdersService],
})
export class OrdersModule {}

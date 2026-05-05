import { Injectable } from "@nestjs/common";
import { AppException } from "../common/errors/app-exception";
import { RestaurantsRepository } from "../restaurants/restaurants.repository";
import { CreateOrderDto } from "./dto/create-order.dto";
import { OrderStatus } from "./order-status.enum";
import { OrdersRepository } from "./orders.repository";

@Injectable()
export class OrdersService {
  constructor(
    private readonly ordersRepository: OrdersRepository,
    private readonly restaurantsRepository: RestaurantsRepository,
  ) {}

  async createOrder(actorUserId: string, dto: CreateOrderDto) {
    const restaurant = await this.restaurantsRepository.findById(dto.restaurantId);
    if (!restaurant) {
      throw new AppException(404, "RESTAURANT_NOT_FOUND", {
        message: "Restaurant not found.",
        domain: "orders",
        kind: "business",
        severity: "warn",
      });
    }

    const restaurantMenu = restaurant.menu ?? [];
    const builtItems: Array<{
      menuItemId: string;
      name: string;
      quantity: number;
      unitPrice: number;
      lineTotal: number;
    }> = [];

    for (const requestedItem of dto.items) {
      const menuItem = restaurantMenu.find((item) => String(item.id) === requestedItem.menuItemId);
      if (!menuItem) {
        throw new AppException(400, "MENU_ITEM_NOT_FOUND", {
          message: "Menu item not found.",
          domain: "orders",
          kind: "business",
          severity: "warn",
          params: {
            restaurantId: dto.restaurantId,
            menuItemId: requestedItem.menuItemId,
          },
        });
      }

      const lineTotal = menuItem.price * requestedItem.quantity;
      builtItems.push({
        menuItemId: requestedItem.menuItemId,
        name: menuItem.name,
        quantity: requestedItem.quantity,
        unitPrice: menuItem.price,
        lineTotal,
      });
    }

    const totalPrice = builtItems.reduce((sum, item) => sum + item.lineTotal, 0);

    return this.ordersRepository.createOrder({
      userId: actorUserId,
      restaurantId: dto.restaurantId,
      items: builtItems,
      totalPrice,
      status: OrderStatus.PENDING,
    });
  }

  async getOrderById(_actorUserId: string, orderId: string) {
    const order = await this.ordersRepository.findById(orderId);
    if (!order) {
      throw new AppException(404, "ORDER_NOT_FOUND", {
        message: "Order not found.",
        domain: "orders",
        kind: "business",
        severity: "warn",
        params: { orderId },
      });
    }
    return order;
  }

  async getOrdersByUserId(actorUserId: string) {
    return this.ordersRepository.findByUserId(actorUserId);
  }
}

import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { OrderItemEntity } from "./order-item.entity";
import { OrderStatus } from "./order-status.enum";
import { OrderEntity } from "./orders.entity";

type CreateOrderRepositoryInput = {
  userId: string;
  restaurantId: string;
  items: Array<{
    menuItemId: string;
    name: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }>;
  totalPrice: number;
  status?: OrderStatus;
};

@Injectable()
export class OrdersRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly ordersOrmRepository: Repository<OrderEntity>,
    @InjectRepository(OrderItemEntity)
    private readonly orderItemsOrmRepository: Repository<OrderItemEntity>,
  ) {}

  async createOrder(input: CreateOrderRepositoryInput) {
    const order = this.ordersOrmRepository.create({
      userId: input.userId,
      restaurantId: input.restaurantId,
      totalPrice: input.totalPrice,
      status: input.status ?? OrderStatus.PENDING,
      items: input.items.map((item) =>
        this.orderItemsOrmRepository.create({
          menuItemId: item.menuItemId,
          name: item.name,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          lineTotal: item.lineTotal,
        }),
      ),
    });

    return this.ordersOrmRepository.save(order);
  }

  findById(orderId: string) {
    return this.ordersOrmRepository.findOne({ where: { id: orderId } });
  }

  findByUserId(userId: string) {
    return this.ordersOrmRepository.find({ where: { userId }, order: { createdAt: "DESC" } });
  }
}

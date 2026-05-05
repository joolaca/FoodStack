import { RestaurantsRepository } from "../restaurants/restaurants.repository";
import { CreateOrderDto } from "./dto/create-order.dto";
import { OrdersRepository } from "./orders.repository";
export declare class OrdersService {
    private readonly ordersRepository;
    private readonly restaurantsRepository;
    constructor(ordersRepository: OrdersRepository, restaurantsRepository: RestaurantsRepository);
    createOrder(actorUserId: string, dto: CreateOrderDto): Promise<import("./orders.entity").OrderEntity>;
    getOrderById(_actorUserId: string, orderId: string): Promise<import("./orders.entity").OrderEntity>;
    getOrdersByUserId(actorUserId: string): Promise<import("./orders.entity").OrderEntity[]>;
}

import { CanActivate, ExecutionContext } from "@nestjs/common";
import { OrdersRepository } from "../orders.repository";
export declare class OrderOwnerGuard implements CanActivate {
    private readonly ordersRepository;
    constructor(ordersRepository: OrdersRepository);
    canActivate(context: ExecutionContext): Promise<boolean>;
}

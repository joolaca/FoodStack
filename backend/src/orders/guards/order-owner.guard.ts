import { CanActivate, ExecutionContext, Injectable } from "@nestjs/common";
import { Request } from "express";
import { AppException } from "../../common/errors/app-exception";
import { OrdersRepository } from "../orders.repository";

type AuthenticatedRequest = Request & {
  user?: { userId: string };
  order?: any;
};

@Injectable()
export class OrderOwnerGuard implements CanActivate {
  constructor(private readonly ordersRepository: OrdersRepository) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const actorUserId = request.user?.userId;
    const orderIdParam = request.params.id;

    if (!actorUserId) {
      throw new AppException(401, "UNAUTHORIZED", {
        message: "Unauthorized.",
        domain: "orders",
        kind: "auth",
        severity: "warn",
      });
    }

    if (typeof orderIdParam !== "string") {
      throw new AppException(400, "INVALID_ORDER_ID", {
        message: "Invalid order id.",
        domain: "orders",
        kind: "validation",
        severity: "warn",
      });
    }

    const order = await this.ordersRepository.findById(orderIdParam);
    if (!order) {
      throw new AppException(404, "ORDER_NOT_FOUND", {
        message: "Order not found.",
        domain: "orders",
        kind: "business",
        severity: "warn",
      });
    }

    if (order.userId !== actorUserId) {
      throw new AppException(403, "ORDER_FORBIDDEN", {
        message: "This order does not belong to the current user.",
        domain: "orders",
        kind: "permission",
        severity: "warn",
      });
    }

    request.order = order;
    return true;
  }
}

import { Body, Controller, Get, Param, Post, Req, UseGuards } from "@nestjs/common";
import { ApiBearerAuth, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";
import { Request } from "express";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CreateOrderDto } from "./dto/create-order.dto";
import { OrderOwnerGuard } from "./guards/order-owner.guard";
import { OrdersService } from "./orders.service";

type AuthenticatedRequest = Request & {
  user?: { userId: string };
};

@ApiTags("Orders")
@ApiBearerAuth("access-token")
@UseGuards(JwtAuthGuard)
@Controller("orders")
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @ApiOperation({ summary: "Create order" })
  @ApiBody({ type: CreateOrderDto })
  @ApiCreatedResponse({ description: "Order created successfully." })
  @Post()
  createOrder(@Req() req: AuthenticatedRequest, @Body() dto: CreateOrderDto) {
    return this.ordersService.createOrder(req.user!.userId, dto);
  }

  @ApiOperation({ summary: "List my orders" })
  @ApiOkResponse({ description: "Orders fetched successfully." })
  @Get()
  getMyOrders(@Req() req: AuthenticatedRequest) {
    return this.ordersService.getOrdersByUserId(req.user!.userId);
  }

  @ApiOperation({ summary: "Get order details" })
  @ApiParam({ name: "id", description: "Order id" })
  @ApiOkResponse({ description: "Order fetched successfully." })
  @UseGuards(OrderOwnerGuard)
  @Get(":id")
  getOrderById(@Req() req: AuthenticatedRequest, @Param("id") id: string) {
    return this.ordersService.getOrderById(req.user!.userId, id);
  }
}

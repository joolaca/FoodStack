import { Controller, Get, Param } from "@nestjs/common";
import { ApiOkResponse, ApiOperation, ApiParam, ApiTags } from "@nestjs/swagger";
import { RestaurantsService } from "./restaurants.service";

@ApiTags("Restaurants")
@Controller("restaurants")
export class RestaurantsController {
  constructor(private readonly restaurantsService: RestaurantsService) {}

  @ApiOperation({ summary: "List restaurants" })
  @ApiOkResponse({ description: "Restaurants fetched successfully." })
  @Get()
  getAllRestaurants() {
    return this.restaurantsService.getAllRestaurants();
  }

  @ApiOperation({ summary: "Get restaurant details" })
  @ApiParam({ name: "id", description: "Restaurant id" })
  @ApiOkResponse({ description: "Restaurant details fetched successfully." })
  @Get(":id")
  getRestaurantById(@Param("id") id: string) {
    return this.restaurantsService.getRestaurantById(id);
  }
}

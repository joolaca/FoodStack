import { Injectable } from "@nestjs/common";
import { CreateRestaurantInput, CreateRestaurantOverrides } from "./restaurants.types";

@Injectable()
export class RestaurantsFactory {
  private sequence = 0;

  private nextSequence() {
    this.sequence += 1;
    return this.sequence;
  }

  buildCreateRestaurantInput(overrides: CreateRestaurantOverrides = {}): CreateRestaurantInput {
    const seq = this.nextSequence();

    return {
      name: overrides.name ?? `Restaurant ${seq}`,
      description: overrides.description ?? `Description ${seq}`,
      menu:
        overrides.menu ?? [
          { name: `Food ${seq}-1`, description: "Default menu item", price: 1200 },
          { name: `Food ${seq}-2`, description: "Default menu item", price: 1800 },
        ],
    };
  }
}

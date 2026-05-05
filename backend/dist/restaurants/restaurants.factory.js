"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RestaurantsFactory = void 0;
const common_1 = require("@nestjs/common");
let RestaurantsFactory = class RestaurantsFactory {
    constructor() {
        this.sequence = 0;
    }
    nextSequence() {
        this.sequence += 1;
        return this.sequence;
    }
    buildCreateRestaurantInput(overrides = {}) {
        const seq = this.nextSequence();
        return {
            name: overrides.name ?? `Restaurant ${seq}`,
            description: overrides.description ?? `Description ${seq}`,
            menu: overrides.menu ?? [
                { name: `Food ${seq}-1`, description: "Default menu item", price: 1200 },
                { name: `Food ${seq}-2`, description: "Default menu item", price: 1800 },
            ],
        };
    }
};
exports.RestaurantsFactory = RestaurantsFactory;
exports.RestaurantsFactory = RestaurantsFactory = __decorate([
    (0, common_1.Injectable)()
], RestaurantsFactory);
//# sourceMappingURL=restaurants.factory.js.map
"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersBuilderService = void 0;
const common_1 = require("@nestjs/common");
const users_factory_1 = require("./users.factory");
const users_service_1 = require("./users.service");
let UsersBuilderService = class UsersBuilderService {
    constructor(usersService, usersFactory) {
        this.usersService = usersService;
        this.usersFactory = usersFactory;
    }
    async createTestUser(overrides = {}) {
        const input = this.usersFactory.buildCreateUserInput(overrides);
        return this.usersService.createUserRecord(input);
    }
    async deleteUserById(userId) {
        return this.usersService.deleteUserById(userId);
    }
};
exports.UsersBuilderService = UsersBuilderService;
exports.UsersBuilderService = UsersBuilderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        users_factory_1.UsersFactory])
], UsersBuilderService);
//# sourceMappingURL=users-builder.service.js.map
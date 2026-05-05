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
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const bcrypt = require("bcryptjs");
const app_exception_1 = require("../common/errors/app-exception");
const users_repository_1 = require("./users.repository");
let UsersService = class UsersService {
    constructor(usersRepository) {
        this.usersRepository = usersRepository;
    }
    findByEmail(email) {
        return this.usersRepository.findByEmail(email);
    }
    findById(id) {
        return this.usersRepository.findById(id);
    }
    async getById(id) {
        const user = await this.usersRepository.findById(id);
        if (!user) {
            throw new app_exception_1.AppException(404, "USER_NOT_FOUND", {
                message: "User not found.",
                domain: "users",
                kind: "system",
                severity: "warn",
                params: { userId: id },
                context: { operation: "getById" },
            });
        }
        return user;
    }
    async buildCreateUserData(input) {
        return {
            name: input.name.trim(),
            email: input.email.trim().toLowerCase(),
            passwordHash: await bcrypt.hash(input.plainPassword, 10),
        };
    }
    async createUserRecord(input) {
        const normalizedEmail = input.email.trim().toLowerCase();
        const exists = await this.usersRepository.existsByEmail(normalizedEmail);
        if (exists) {
            throw new app_exception_1.AppException(409, "EMAIL_ALREADY_IN_USE", {
                message: "Email already in use.",
                domain: "users",
                kind: "business",
                severity: "warn",
            });
        }
        const prepared = await this.buildCreateUserData({ ...input, email: normalizedEmail });
        return this.usersRepository.createUser(prepared);
    }
    async deleteUserById(userId) {
        const res = await this.usersRepository.deleteById(userId);
        return { deleted: res.affected || 0 };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_repository_1.UsersRepository])
], UsersService);
//# sourceMappingURL=users.service.js.map
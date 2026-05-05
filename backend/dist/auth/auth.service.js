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
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const bcrypt = require("bcryptjs");
const app_exception_1 = require("../common/errors/app-exception");
const users_repository_1 = require("../users/users.repository");
const users_service_1 = require("../users/users.service");
let AuthService = class AuthService {
    constructor(usersRepository, usersService, jwtService) {
        this.usersRepository = usersRepository;
        this.usersService = usersService;
        this.jwtService = jwtService;
    }
    async login(email, password) {
        const normalizedEmail = email.trim().toLowerCase();
        const user = await this.usersRepository.findByEmail(normalizedEmail);
        if (!user) {
            throw new app_exception_1.AppException(401, "INVALID_CREDENTIALS", {
                message: "Invalid email or password.",
                domain: "auth",
                kind: "auth",
                severity: "warn",
            });
        }
        const ok = await bcrypt.compare(password, user.passwordHash);
        if (!ok) {
            throw new app_exception_1.AppException(401, "INVALID_CREDENTIALS", {
                message: "Invalid email or password.",
                domain: "auth",
                kind: "auth",
                severity: "warn",
            });
        }
        const token = await this.jwtService.signAsync({ userId: user.id }, { expiresIn: "1d" });
        return {
            accessToken: token,
            token,
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
            },
        };
    }
    async getMe(userId) {
        const user = await this.usersRepository.findById(userId);
        if (!user) {
            throw new app_exception_1.AppException(401, "INVALID_TOKEN", {
                message: "Invalid or expired token.",
                domain: "auth",
                kind: "auth",
                severity: "warn",
            });
        }
        return {
            id: user.id,
            name: user.name,
            email: user.email,
        };
    }
    async registerAndLogin(name, email, password) {
        const created = await this.usersService.createUserRecord({
            name: name.trim(),
            email: email.trim().toLowerCase(),
            plainPassword: password,
        });
        const token = await this.jwtService.signAsync({ userId: created.id }, { expiresIn: "1d" });
        return {
            accessToken: token,
            token,
            user: {
                id: created.id,
                name: created.name,
                email: created.email,
            },
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_repository_1.UsersRepository,
        users_service_1.UsersService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map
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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersRepository = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const users_entity_1 = require("./users.entity");
let UsersRepository = class UsersRepository {
    constructor(usersOrmRepository) {
        this.usersOrmRepository = usersOrmRepository;
    }
    findByEmail(email) {
        return this.usersOrmRepository.findOne({ where: { email: email.toLowerCase() } });
    }
    findById(userId) {
        return this.usersOrmRepository.findOne({ where: { id: userId } });
    }
    async existsByEmail(email, excludeUserId) {
        const normalizedEmail = email.toLowerCase();
        const user = await this.usersOrmRepository.findOne({ where: { email: normalizedEmail } });
        if (!user) {
            return false;
        }
        if (excludeUserId && user.id === excludeUserId) {
            return false;
        }
        return true;
    }
    async createUser(params) {
        const entity = this.usersOrmRepository.create({
            name: params.name,
            email: params.email,
            passwordHash: params.passwordHash,
        });
        return this.usersOrmRepository.save(entity);
    }
    async deleteById(userId) {
        return this.usersOrmRepository.delete({ id: userId });
    }
};
exports.UsersRepository = UsersRepository;
exports.UsersRepository = UsersRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(users_entity_1.UserEntity)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersRepository);
//# sourceMappingURL=users.repository.js.map
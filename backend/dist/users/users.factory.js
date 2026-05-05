"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersFactory = void 0;
const common_1 = require("@nestjs/common");
let UsersFactory = class UsersFactory {
    constructor() {
        this.sequence = 0;
    }
    nextSequence() {
        this.sequence += 1;
        return this.sequence;
    }
    generateName() {
        const seq = this.nextSequence();
        return `Test User ${seq}`;
    }
    generateEmail() {
        const seq = this.sequence || this.nextSequence();
        return `testuser${seq}@example.com`;
    }
    generatePassword() {
        return "password123";
    }
    buildCreateUserInput(overrides = {}) {
        const generatedName = overrides.name ?? this.generateName();
        const generatedEmail = overrides.email ?? this.generateEmail();
        return {
            name: generatedName,
            email: generatedEmail,
            plainPassword: overrides.plainPassword ?? this.generatePassword(),
        };
    }
};
exports.UsersFactory = UsersFactory;
exports.UsersFactory = UsersFactory = __decorate([
    (0, common_1.Injectable)()
], UsersFactory);
//# sourceMappingURL=users.factory.js.map
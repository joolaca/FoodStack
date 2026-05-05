import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UserEntity } from "./users.entity";
import { UsersBuilderService } from "./users-builder.service";
import { UsersFactory } from "./users.factory";
import { UsersRepository } from "./users.repository";
import { UsersService } from "./users.service";

@Module({
  imports: [TypeOrmModule.forFeature([UserEntity])],
  providers: [UsersService, UsersRepository, UsersFactory, UsersBuilderService],
  exports: [UsersService, UsersRepository, UsersFactory, UsersBuilderService],
})
export class UsersModule {}

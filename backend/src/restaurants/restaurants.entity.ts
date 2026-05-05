import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { RestaurantMenuItemEntity } from "./restaurant-menu-item.entity";

@Entity({ name: "restaurants" })
export class RestaurantEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 120 })
  name!: string;

  @Column({ type: "varchar", length: 255, default: "" })
  description!: string;

  @OneToMany(() => RestaurantMenuItemEntity, (menuItem) => menuItem.restaurant, {
    cascade: true,
    eager: true,
  })
  menu!: RestaurantMenuItemEntity[];

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}

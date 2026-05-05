import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { RestaurantEntity } from "./restaurants.entity";

@Entity({ name: "restaurant_menu_items" })
export class RestaurantMenuItemEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => RestaurantEntity, (restaurant) => restaurant.menu, { onDelete: "CASCADE" })
  restaurant!: RestaurantEntity;

  @Column({ type: "varchar", length: 100 })
  name!: string;

  @Column({ type: "varchar", length: 255, default: "" })
  description!: string;

  @Column({ type: "int" })
  price!: number;
}

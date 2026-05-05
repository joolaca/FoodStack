import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { OrderEntity } from "./orders.entity";

@Entity({ name: "order_items" })
export class OrderItemEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @ManyToOne(() => OrderEntity, (order) => order.items, { onDelete: "CASCADE" })
  order!: OrderEntity;

  @Column({ type: "varchar", length: 255 })
  menuItemId!: string;

  @Column({ type: "varchar", length: 120 })
  name!: string;

  @Column({ type: "int" })
  quantity!: number;

  @Column({ type: "int" })
  unitPrice!: number;

  @Column({ type: "int" })
  lineTotal!: number;
}

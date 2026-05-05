import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "error_logs" })
export class ErrorLogEntity {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 255, nullable: true })
  path!: string | null;

  @Column({ type: "varchar", length: 16, nullable: true })
  method!: string | null;

  @Column({ type: "varchar", length: 255, nullable: true })
  actorUserId!: string | null;

  @Column({ type: "text", nullable: true })
  message!: string | null;

  @Column({ type: "text", nullable: true })
  stack!: string | null;

  @Column({ type: "jsonb", nullable: true })
  requestBody!: Record<string, any> | null;

  @CreateDateColumn()
  createdAt!: Date;
}

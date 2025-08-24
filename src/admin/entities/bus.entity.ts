import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { AdminEntity } from '../../admin/entities/admin.entity';

@Entity('bus')
export class BusEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  numberPlate: string;

  @Column()
  capacity: number;

  @Column()
  model: string;

  @Column({ default: 'active' })
  status: string;

  @ManyToOne(() => AdminEntity, admin => admin.buses)
  managedBy: AdminEntity;
}
import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('vehicle_history')
@Index(['vehicleId', 'timestamp'])
export class VehicleHistory {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  vehicleId: string;

  @Column('numeric')
  soc: number;

  @Column('numeric')
  kwhDeliveredDc: number;

  @Column('numeric')
  batteryTemp: number;

  @Column()
  timestamp: Date;
}

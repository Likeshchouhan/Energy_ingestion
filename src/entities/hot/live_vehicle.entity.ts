import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('live_vehicles')
export class LiveVehicle {
  @PrimaryColumn()
  vehicleId: string;

  @Column('numeric')
  soc: number;

  @Column('numeric')
  lastKwhDeliveredDc: number;

  @Column('numeric')
  batteryTemp: number;

  @Column()
  updatedAt: Date;
}

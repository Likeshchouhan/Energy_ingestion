import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('live_meters')
export class LiveMeter {
  @PrimaryColumn()
  meterId: string;

  @Column('numeric')
  lastKwhConsumedAc: number;

  @Column('numeric')
  voltage: number;

  @Column()
  updatedAt: Date;
}

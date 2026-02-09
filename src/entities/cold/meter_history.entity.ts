import { Entity, PrimaryGeneratedColumn, Column, Index } from 'typeorm';

@Entity('meter_history')
@Index(['meterId', 'timestamp'])
export class MeterHistory {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column()
  meterId: string;

  @Column('numeric')
  kwhConsumedAc: number;

  @Column('numeric')
  voltage: number;

  @Column()
  timestamp: Date;
}

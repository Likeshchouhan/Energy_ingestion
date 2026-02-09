import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngestionController } from './ingestion.controller';
import { IngestionService } from './ingestion.service';
import { MeterHistory } from '../entities/cold/meter_history.entity';
import { VehicleHistory } from '../entities/cold/vehicle_history.entity';
import { LiveMeter } from '../entities/hot/live_meter.entity';
import { LiveVehicle } from '../entities/hot/live_vehicle.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      MeterHistory,
      VehicleHistory,
      LiveMeter,
      LiveVehicle,
    ]),
  ],
  controllers: [IngestionController],
  providers: [IngestionService],
})
export class IngestionModule {}

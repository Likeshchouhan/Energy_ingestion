import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeterHistory } from '../entities/cold/meter_history.entity';
import { VehicleHistory } from '../entities/cold/vehicle_history.entity';
import { LiveMeter } from '../entities/hot/live_meter.entity';
import { LiveVehicle } from '../entities/hot/live_vehicle.entity';
import { MeterTelemetryDto } from './dto/meter.dto';
import { VehicleTelemetryDto } from './dto/vehicle.dto';

@Injectable()
export class IngestionService {
  constructor(
    @InjectRepository(MeterHistory)
    private meterHistoryRepo: Repository<MeterHistory>,
    @InjectRepository(VehicleHistory)
    private vehicleHistoryRepo: Repository<VehicleHistory>,
    @InjectRepository(LiveMeter)
    private liveMeterRepo: Repository<LiveMeter>,
    @InjectRepository(LiveVehicle)
    private liveVehicleRepo: Repository<LiveVehicle>,
  ) {}

  async ingestMeter(dto: MeterTelemetryDto) {
    const timestamp = new Date(dto.timestamp);

    await this.meterHistoryRepo.insert({
      meterId: dto.meterId,
      kwhConsumedAc: dto.kwhConsumedAc,
      voltage: dto.voltage,
      timestamp,
    });

    await this.liveMeterRepo.upsert(
      {
        meterId: dto.meterId,
        lastKwhConsumedAc: dto.kwhConsumedAc,
        voltage: dto.voltage,
        updatedAt: timestamp,
      },
      ['meterId'],
    );

    return { status: 'ok' };
  }

  async ingestVehicle(dto: VehicleTelemetryDto) {
    const timestamp = new Date(dto.timestamp);

    // Cold path
    await this.vehicleHistoryRepo.insert({
      vehicleId: dto.vehicleId,
      soc: dto.soc,
      kwhDeliveredDc: dto.kwhDeliveredDc,
      batteryTemp: dto.batteryTemp,
      timestamp,
    });

    // Hot path
    await this.liveVehicleRepo.upsert(
      {
        vehicleId: dto.vehicleId,
        soc: dto.soc,
        lastKwhDeliveredDc: dto.kwhDeliveredDc,
        batteryTemp: dto.batteryTemp,
        updatedAt: timestamp,
      },
      ['vehicleId'],
    );

    return { status: 'ok' };
  }
}

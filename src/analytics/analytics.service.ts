import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MeterHistory } from '../entities/cold/meter_history.entity';
import { VehicleHistory } from '../entities/cold/vehicle_history.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(MeterHistory)
    private meterRepo: Repository<MeterHistory>,
    @InjectRepository(VehicleHistory)
    private vehicleRepo: Repository<VehicleHistory>,
  ) {}

async getPerformance(vehicleId: string) {
  const ac = await this.meterRepo.query(
    `
    SELECT COALESCE(SUM(m."kwhConsumedAc"), 0) AS "totalAc"
    FROM meter_history m
    JOIN vehicle_meter_map vmm 
      ON vmm.meter_id = m."meterId"
    WHERE vmm.vehicle_id = $1
      AND m."timestamp" >= now() - interval '24 hours'
    `,
    [vehicleId],
  );

  const dc = await this.vehicleRepo.query(
    `
    SELECT 
      COALESCE(SUM(v."kwhDeliveredDc"), 0) AS "totalDc",
      COALESCE(AVG(v."batteryTemp"), 0) AS "avgTemp"
    FROM vehicle_history v
    WHERE v."vehicleId" = $1
      AND v."timestamp" >= now() - interval '24 hours'
    `,
    [vehicleId],
  );

  const totalAc = Number(ac[0].totalAc);
  const totalDc = Number(dc[0].totalDc);
  const avgTemp = Number(dc[0].avgTemp);

  return {
    vehicleId,
    totalAcConsumed: totalAc,
    totalDcDelivered: totalDc,
    efficiencyRatio: totalAc ? totalDc / totalAc : 0,
    avgBatteryTemp: avgTemp,
  };
}


}

import { Module } from '@nestjs/common';
import { DatabaseModule } from './db/database.module';
import { IngestionModule } from './ingestion/ingestion.module';
import { AnalyticsModule } from './analytics/analytics.module';

@Module({
  imports: [DatabaseModule, IngestionModule, AnalyticsModule],
})
export class AppModule {}

// api/src/repairs/repairs.module.ts
import { Module } from '@nestjs/common';
import { RepairsController } from './repairs.controller';

@Module({
  controllers: [RepairsController],
})
export class RepairsModule {}
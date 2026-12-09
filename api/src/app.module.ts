// api/src/app.module.ts
import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { ToolsModule } from './tools/tools.module';
import { LoanRequestsModule } from './loan-requests/loan-requests.module';
import { ReservationsModule } from './reservations/reservations.module';
import { RepairsModule } from './repairs/repairs.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ToolsModule,
    LoanRequestsModule,
    ReservationsModule,
    RepairsModule,
  ],
})
export class AppModule {}
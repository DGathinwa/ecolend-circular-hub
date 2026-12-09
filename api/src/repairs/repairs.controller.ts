// api/src/repairs/repairs.controller.ts
import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Min } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { PrismaService } from '../prisma/prisma.service';

class CreateRepairLogDto {
  @IsString() @IsNotEmpty() itemRepaired: string;
  @Type(() => Number) @IsNumber() @Min(0.1) wasteDivertedKg: number;
  @Type(() => Number) @IsNumber() @Min(0.1) co2SavedKg: number;
  @IsOptional() @IsString() notes?: string;
  @IsOptional() @Type(() => Number) @IsInt() toolId?: number;
}

@Controller('repairs')
export class RepairsController {
  constructor(private prisma: PrismaService) {}

  @Get('impact')
  async getCommunityImpact() {
    const [agg, recentLogs, completedLoans] = await Promise.all([
      this.prisma.repairLog.aggregate({
        _sum: { co2SavedKg: true, wasteDivertedKg: true },
        _count: { id: true },
      }),
      this.prisma.repairLog.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { name: true } },
          tool: { select: { name: true } },
        },
      }),
      this.prisma.loanRequest.count({ where: { status: 'RETURNED' } }),
    ]);

    return {
      totalCo2SavedKg: Number((agg._sum.co2SavedKg ?? 0).toFixed(1)),
      totalWasteDivertedKg: Number((agg._sum.wasteDivertedKg ?? 0).toFixed(1)),
      verifiedRepairsCount: agg._count.id,
      circularLoansCompleted: completedLoans,
      recentLogs,
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  create(@Req() req: any, @Body() dto: CreateRepairLogDto) {
    return this.prisma.repairLog.create({
      data: {
        itemRepaired: dto.itemRepaired,
        wasteDivertedKg: dto.wasteDivertedKg,
        co2SavedKg: dto.co2SavedKg,
        notes: dto.notes,
        toolId: dto.toolId,
        userId: req.user.userId,
      },
      include: {
        user: { select: { name: true } },
        tool: { select: { name: true } },
      },
    });
  }
}
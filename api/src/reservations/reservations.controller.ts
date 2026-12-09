// api/src/reservations/reservations.controller.ts
import {
  Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards,
} from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, Min } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { ReservationsService } from './reservations.service';

class CreateReservationDto {
  @Type(() => Number) @IsInt() @Min(1) workstationId: number;
  @IsString() @IsNotEmpty() date: string;
  @IsString() @IsNotEmpty() startTime: string;
  @IsString() @IsNotEmpty() endTime: string;
}

@Controller()
export class ReservationsController {
  constructor(private reservationsService: ReservationsService) {}

  @Get('workstations')
  findWorkstations() {
    return this.reservationsService.findWorkstations();
  }

  @Post('reservations')
  @UseGuards(JwtAuthGuard)
  create(@Req() req: any, @Body() dto: CreateReservationDto) {
    return this.reservationsService.create(req.user.userId, dto);
  }

  @Get('reservations/my')
  @UseGuards(JwtAuthGuard)
  findMine(@Req() req: any) {
    return this.reservationsService.findByUser(req.user.userId);
  }

  @Get(['reservations', 'admin/reservations'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  findAll() {
    return this.reservationsService.findAll();
  }

  @Patch(['reservations/:id/cancel', 'admin/reservations/:id/cancel'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  cancel(@Param('id', ParseIntPipe) id: number) {
    return this.reservationsService.cancel(id);
  }
}
// api/src/reservations/reservations.service.ts
import {
  BadRequestException, ConflictException, Injectable, NotFoundException,
} from '@nestjs/common';
import { ReservationStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReservationsService {
  constructor(private prisma: PrismaService) {}

  findWorkstations() {
    return this.prisma.workstation.findMany({ orderBy: { id: 'asc' } });
  }

  async create(
    userId: number,
    dto: { workstationId: number; date: string; startTime: string; endTime: string },
  ) {
    if (dto.endTime <= dto.startTime) {
      throw new BadRequestException('End time must be later than start time');
    }

    const workstation = await this.prisma.workstation.findUnique({
      where: { id: dto.workstationId },
    });
    if (!workstation) {
      throw new NotFoundException(`Workstation #${dto.workstationId} not found`);
    }

    const conflict = await this.prisma.reservation.findFirst({
      where: {
        workstationId: dto.workstationId,
        date: dto.date,
        status: ReservationStatus.CONFIRMED,
        startTime: { lt: dto.endTime },
        endTime: { gt: dto.startTime },
      },
    });

    if (conflict) {
      throw new ConflictException('This workstation bay is already booked for that time slot');
    }

    return this.prisma.reservation.create({
      data: {
        userId,
        workstationId: dto.workstationId,
        date: dto.date,
        startTime: dto.startTime,
        endTime: dto.endTime,
        status: ReservationStatus.CONFIRMED,
      },
      include: {
        workstation: true,
        user: { select: { id: true, name: true, email: true } },
      },
    });
  }

  findAll() {
    return this.prisma.reservation.findMany({
      include: {
        workstation: true,
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
    });
  }

  findByUser(userId: number) {
    return this.prisma.reservation.findMany({
      where: { userId },
      include: { workstation: true },
      orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
    });
  }

  async cancel(id: number) {
    const res = await this.prisma.reservation.findUnique({ where: { id } });
    if (!res) throw new NotFoundException(`Reservation #${id} not found`);
    return this.prisma.reservation.update({
      where: { id },
      data: { status: ReservationStatus.CANCELLED },
      include: { workstation: true },
    });
  }
}
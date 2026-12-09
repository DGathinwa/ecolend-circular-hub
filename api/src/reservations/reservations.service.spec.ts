import { ConflictException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { ReservationsService } from './reservations.service';

describe('ReservationsService', () => {
  let service: ReservationsService;
  const mockPrisma = {
    workstation: { findUnique: jest.fn(), findMany: jest.fn() },
    reservation: { findFirst: jest.fn(), create: jest.fn() },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module = await Test.createTestingModule({
      providers: [
        ReservationsService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();
    service = module.get(ReservationsService);
  });

  it('throws ConflictException when time window overlaps an existing booking', async () => {
    mockPrisma.workstation.findUnique.mockResolvedValue({ id: 1, name: 'Bay A' });
    mockPrisma.reservation.findFirst.mockResolvedValue({ id: 99, startTime: '10:00', endTime: '12:00' });

    await expect(
      service.create(1, {
        workstationId: 1,
        date: '2026-06-15',
        startTime: '11:00',
        endTime: '13:00',
      }),
    ).rejects.toThrow(ConflictException);
  });

  it('creates reservation when no overlap exists', async () => {
    mockPrisma.workstation.findUnique.mockResolvedValue({ id: 1, name: 'Bay A' });
    mockPrisma.reservation.findFirst.mockResolvedValue(null);
    mockPrisma.reservation.create.mockResolvedValue({ id: 100, status: 'CONFIRMED' });

    const result = await service.create(1, {
      workstationId: 1,
      date: '2026-06-15',
      startTime: '13:00',
      endTime: '15:00',
    });
    expect(result.status).toBe('CONFIRMED');
  });
});
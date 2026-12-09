import { PrismaService } from '../prisma/prisma.service';
export declare class ReservationsService {
    private prisma;
    constructor(prisma: PrismaService);
    findWorkstations(): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        name: string;
        capacity: number;
        equipment: string;
    }[]>;
    create(userId: number, dto: {
        workstationId: number;
        date: string;
        startTime: string;
        endTime: string;
    }): Promise<{
        user: {
            id: number;
            email: string;
            name: string;
        };
        workstation: {
            id: number;
            name: string;
            capacity: number;
            equipment: string;
        };
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.ReservationStatus;
        workstationId: number;
        date: string;
        startTime: string;
        endTime: string;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        user: {
            id: number;
            email: string;
            name: string;
        };
        workstation: {
            id: number;
            name: string;
            capacity: number;
            equipment: string;
        };
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.ReservationStatus;
        workstationId: number;
        date: string;
        startTime: string;
        endTime: string;
    })[]>;
    findByUser(userId: number): import("@prisma/client").Prisma.PrismaPromise<({
        workstation: {
            id: number;
            name: string;
            capacity: number;
            equipment: string;
        };
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.ReservationStatus;
        workstationId: number;
        date: string;
        startTime: string;
        endTime: string;
    })[]>;
    cancel(id: number): Promise<{
        workstation: {
            id: number;
            name: string;
            capacity: number;
            equipment: string;
        };
    } & {
        id: number;
        createdAt: Date;
        userId: number;
        status: import("@prisma/client").$Enums.ReservationStatus;
        workstationId: number;
        date: string;
        startTime: string;
        endTime: string;
    }>;
}

import { ReservationsService } from './reservations.service';
declare class CreateReservationDto {
    workstationId: number;
    date: string;
    startTime: string;
    endTime: string;
}
export declare class ReservationsController {
    private reservationsService;
    constructor(reservationsService: ReservationsService);
    findWorkstations(): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        name: string;
        capacity: number;
        equipment: string;
    }[]>;
    create(req: any, dto: CreateReservationDto): Promise<{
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
    findMine(req: any): import("@prisma/client").Prisma.PrismaPromise<({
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
export {};

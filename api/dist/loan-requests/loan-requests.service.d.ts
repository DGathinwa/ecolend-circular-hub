import { LoanStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
export declare class LoanRequestsService {
    private prisma;
    constructor(prisma: PrismaService);
    create(userId: number, toolId: number, dueDate?: string): Promise<{
        user: {
            id: number;
            email: string;
            name: string;
        };
        tool: {
            id: number;
            name: string;
            createdAt: Date;
            description: string;
            brand: string;
            serialCode: string;
            co2SavedKg: number;
            totalUnits: number;
            availableUnits: number;
            categoryId: number;
        };
    } & {
        id: number;
        userId: number;
        toolId: number;
        toolName: string;
        toolBrand: string;
        co2SavedSnapshot: number;
        status: import("@prisma/client").$Enums.LoanStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        lateFee: number;
    }>;
    findAll(): import("@prisma/client").Prisma.PrismaPromise<({
        user: {
            id: number;
            email: string;
            name: string;
        };
        tool: {
            id: number;
            name: string;
            createdAt: Date;
            description: string;
            brand: string;
            serialCode: string;
            co2SavedKg: number;
            totalUnits: number;
            availableUnits: number;
            categoryId: number;
        };
    } & {
        id: number;
        userId: number;
        toolId: number;
        toolName: string;
        toolBrand: string;
        co2SavedSnapshot: number;
        status: import("@prisma/client").$Enums.LoanStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        lateFee: number;
    })[]>;
    findByUser(userId: number): import("@prisma/client").Prisma.PrismaPromise<({
        tool: {
            id: number;
            name: string;
            createdAt: Date;
            description: string;
            brand: string;
            serialCode: string;
            co2SavedKg: number;
            totalUnits: number;
            availableUnits: number;
            categoryId: number;
        };
    } & {
        id: number;
        userId: number;
        toolId: number;
        toolName: string;
        toolBrand: string;
        co2SavedSnapshot: number;
        status: import("@prisma/client").$Enums.LoanStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        lateFee: number;
    })[]>;
    updateStatus(id: number, status: LoanStatus, returnDateInput?: string): Promise<{
        user: {
            id: number;
            email: string;
            name: string;
        };
        tool: {
            id: number;
            name: string;
            createdAt: Date;
            description: string;
            brand: string;
            serialCode: string;
            co2SavedKg: number;
            totalUnits: number;
            availableUnits: number;
            categoryId: number;
        };
    } & {
        id: number;
        userId: number;
        toolId: number;
        toolName: string;
        toolBrand: string;
        co2SavedSnapshot: number;
        status: import("@prisma/client").$Enums.LoanStatus;
        requestDate: Date;
        dueDate: Date | null;
        returnDate: Date | null;
        lateFee: number;
    }>;
}

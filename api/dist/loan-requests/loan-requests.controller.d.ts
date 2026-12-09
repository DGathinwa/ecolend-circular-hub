import { LoanStatus } from '@prisma/client';
import { LoanRequestsService } from './loan-requests.service';
declare class CreateLoanDto {
    toolId: number;
    dueDate?: string;
}
declare class UpdateLoanDto {
    status: LoanStatus;
    returnDate?: string;
}
export declare class LoanRequestsController {
    private loanRequestsService;
    constructor(loanRequestsService: LoanRequestsService);
    create(req: any, dto: CreateLoanDto): Promise<{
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
    findMine(req: any): import("@prisma/client").Prisma.PrismaPromise<({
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
    updateStatus(id: number, dto: UpdateLoanDto): Promise<{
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
export {};

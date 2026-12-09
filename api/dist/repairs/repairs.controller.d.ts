import { PrismaService } from '../prisma/prisma.service';
declare class CreateRepairLogDto {
    itemRepaired: string;
    wasteDivertedKg: number;
    co2SavedKg: number;
    notes?: string;
    toolId?: number;
}
export declare class RepairsController {
    private prisma;
    constructor(prisma: PrismaService);
    getCommunityImpact(): Promise<{
        totalCo2SavedKg: number;
        totalWasteDivertedKg: number;
        verifiedRepairsCount: number;
        circularLoansCompleted: number;
        recentLogs: ({
            user: {
                name: string;
            };
            tool: {
                name: string;
            } | null;
        } & {
            id: number;
            createdAt: Date;
            co2SavedKg: number;
            userId: number;
            toolId: number | null;
            itemRepaired: string;
            wasteDivertedKg: number;
            notes: string | null;
        })[];
    }>;
    create(req: any, dto: CreateRepairLogDto): import("@prisma/client").Prisma.Prisma__RepairLogClient<{
        user: {
            name: string;
        };
        tool: {
            name: string;
        } | null;
    } & {
        id: number;
        createdAt: Date;
        co2SavedKg: number;
        userId: number;
        toolId: number | null;
        itemRepaired: string;
        wasteDivertedKg: number;
        notes: string | null;
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
}
export {};

import { PrismaService } from '../prisma/prisma.service';
export declare class ToolsService {
    private prisma;
    constructor(prisma: PrismaService);
    findCategories(): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        name: string;
    }[]>;
    findAll(query: {
        categoryId?: string;
        search?: string;
        page?: string;
        limit?: string;
    }): Promise<{
        items: {
            avgRating: number | null;
            reviewCount: number;
            category: {
                id: number;
                name: string;
            };
            reviews: {
                rating: number;
            }[];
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
        }[];
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    }>;
    findOne(id: number): Promise<{
        category: {
            id: number;
            name: string;
        };
        reviews: ({
            user: {
                id: number;
                name: string;
            };
        } & {
            id: number;
            createdAt: Date;
            rating: number;
            comment: string;
            userId: number;
            toolId: number;
        })[];
    } & {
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
    }>;
    create(dto: any): import("@prisma/client").Prisma.Prisma__ToolClient<{
        category: {
            id: number;
            name: string;
        };
    } & {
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
    }, never, import("@prisma/client/runtime/library").DefaultArgs, import("@prisma/client").Prisma.PrismaClientOptions>;
    remove(id: number): Promise<{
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
    }>;
    upsertReview(userId: number, toolId: number, dto: {
        rating: number;
        comment: string;
    }): Promise<{
        user: {
            id: number;
            name: string;
        };
    } & {
        id: number;
        createdAt: Date;
        rating: number;
        comment: string;
        userId: number;
        toolId: number;
    }>;
}

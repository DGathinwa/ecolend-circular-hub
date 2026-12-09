import { ToolsService } from './tools.service';
declare class CreateToolDto {
    name: string;
    brand: string;
    serialCode: string;
    description: string;
    co2SavedKg?: number;
    totalUnits: number;
    categoryId: number;
}
declare class CreateReviewDto {
    rating: number;
    comment: string;
}
export declare class ToolsController {
    private toolsService;
    constructor(toolsService: ToolsService);
    findCategories(): import("@prisma/client").Prisma.PrismaPromise<{
        id: number;
        name: string;
    }[]>;
    findAll(categoryId?: string, search?: string, page?: string, limit?: string): Promise<{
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
    create(dto: CreateToolDto): import("@prisma/client").Prisma.Prisma__ToolClient<{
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
    addReview(id: number, req: any, dto: CreateReviewDto): Promise<{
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
export {};

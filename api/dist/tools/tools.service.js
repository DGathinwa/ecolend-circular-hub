"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ToolsService = class ToolsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findCategories() {
        return this.prisma.category.findMany({ orderBy: { name: 'asc' } });
    }
    async findAll(query) {
        const page = Math.max(1, Number(query.page) || 1);
        const limit = Math.max(1, Number(query.limit) || 12);
        const skip = (page - 1) * limit;
        const where = {};
        if (query.categoryId)
            where.categoryId = Number(query.categoryId);
        if (query.search) {
            where.OR = [
                { name: { contains: query.search, mode: 'insensitive' } },
                { brand: { contains: query.search, mode: 'insensitive' } },
                { description: { contains: query.search, mode: 'insensitive' } },
            ];
        }
        const [items, total] = await Promise.all([
            this.prisma.tool.findMany({
                where,
                skip,
                take: limit,
                include: {
                    category: true,
                    reviews: { select: { rating: true } },
                },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.tool.count({ where }),
        ]);
        const enriched = items.map((tool) => {
            const avgRating = tool.reviews.length > 0
                ? Number((tool.reviews.reduce((sum, r) => sum + r.rating, 0) /
                    tool.reviews.length).toFixed(1))
                : null;
            return { ...tool, avgRating, reviewCount: tool.reviews.length };
        });
        return { items: enriched, total, page, limit, totalPages: Math.ceil(total / limit) };
    }
    async findOne(id) {
        const tool = await this.prisma.tool.findUnique({
            where: { id },
            include: {
                category: true,
                reviews: {
                    include: { user: { select: { id: true, name: true } } },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });
        if (!tool)
            throw new common_1.NotFoundException(`Tool #${id} not found`);
        return tool;
    }
    create(dto) {
        return this.prisma.tool.create({
            data: {
                name: dto.name,
                brand: dto.brand,
                serialCode: dto.serialCode,
                description: dto.description,
                co2SavedKg: Number(dto.co2SavedKg ?? 10),
                totalUnits: Number(dto.totalUnits ?? 1),
                availableUnits: Number(dto.totalUnits ?? 1),
                categoryId: Number(dto.categoryId),
            },
            include: { category: true },
        });
    }
    async remove(id) {
        await this.findOne(id);
        return this.prisma.tool.delete({ where: { id } });
    }
    async upsertReview(userId, toolId, dto) {
        await this.findOne(toolId);
        return this.prisma.toolReview.upsert({
            where: { userId_toolId: { userId, toolId } },
            update: { rating: dto.rating, comment: dto.comment },
            create: { userId, toolId, rating: dto.rating, comment: dto.comment },
            include: { user: { select: { id: true, name: true } } },
        });
    }
};
exports.ToolsService = ToolsService;
exports.ToolsService = ToolsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ToolsService);
//# sourceMappingURL=tools.service.js.map
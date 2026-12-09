// api/src/tools/tools.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ToolsService {
  constructor(private prisma: PrismaService) {}

  findCategories() {
    return this.prisma.category.findMany({ orderBy: { name: 'asc' } });
  }

  async findAll(query: { categoryId?: string; search?: string; page?: string; limit?: string }) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.max(1, Number(query.limit) || 12);
    const skip = (page - 1) * limit;

    const where: any = {};
    if (query.categoryId) where.categoryId = Number(query.categoryId);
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
      const avgRating =
        tool.reviews.length > 0
          ? Number(
              (
                tool.reviews.reduce((sum, r) => sum + r.rating, 0) /
                tool.reviews.length
              ).toFixed(1),
            )
          : null;
      return { ...tool, avgRating, reviewCount: tool.reviews.length };
    });

    return { items: enriched, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findOne(id: number) {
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
    if (!tool) throw new NotFoundException(`Tool #${id} not found`);
    return tool;
  }

  create(dto: any) {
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

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.tool.delete({ where: { id } });
  }

  async upsertReview(userId: number, toolId: number, dto: { rating: number; comment: string }) {
    await this.findOne(toolId);
    return this.prisma.toolReview.upsert({
      where: { userId_toolId: { userId, toolId } },
      update: { rating: dto.rating, comment: dto.comment },
      create: { userId, toolId, rating: dto.rating, comment: dto.comment },
      include: { user: { select: { id: true, name: true } } },
    });
  }
}
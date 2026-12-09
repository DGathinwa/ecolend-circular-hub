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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RepairsController = void 0;
const common_1 = require("@nestjs/common");
const class_transformer_1 = require("class-transformer");
const class_validator_1 = require("class-validator");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
const prisma_service_1 = require("../prisma/prisma.service");
class CreateRepairLogDto {
    itemRepaired;
    wasteDivertedKg;
    co2SavedKg;
    notes;
    toolId;
}
__decorate([
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    __metadata("design:type", String)
], CreateRepairLogDto.prototype, "itemRepaired", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.1),
    __metadata("design:type", Number)
], CreateRepairLogDto.prototype, "wasteDivertedKg", void 0);
__decorate([
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.1),
    __metadata("design:type", Number)
], CreateRepairLogDto.prototype, "co2SavedKg", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateRepairLogDto.prototype, "notes", void 0);
__decorate([
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateRepairLogDto.prototype, "toolId", void 0);
let RepairsController = class RepairsController {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCommunityImpact() {
        const [agg, recentLogs, completedLoans] = await Promise.all([
            this.prisma.repairLog.aggregate({
                _sum: { co2SavedKg: true, wasteDivertedKg: true },
                _count: { id: true },
            }),
            this.prisma.repairLog.findMany({
                take: 5,
                orderBy: { createdAt: 'desc' },
                include: {
                    user: { select: { name: true } },
                    tool: { select: { name: true } },
                },
            }),
            this.prisma.loanRequest.count({ where: { status: 'RETURNED' } }),
        ]);
        return {
            totalCo2SavedKg: Number((agg._sum.co2SavedKg ?? 0).toFixed(1)),
            totalWasteDivertedKg: Number((agg._sum.wasteDivertedKg ?? 0).toFixed(1)),
            verifiedRepairsCount: agg._count.id,
            circularLoansCompleted: completedLoans,
            recentLogs,
        };
    }
    create(req, dto) {
        return this.prisma.repairLog.create({
            data: {
                itemRepaired: dto.itemRepaired,
                wasteDivertedKg: dto.wasteDivertedKg,
                co2SavedKg: dto.co2SavedKg,
                notes: dto.notes,
                toolId: dto.toolId,
                userId: req.user.userId,
            },
            include: {
                user: { select: { name: true } },
                tool: { select: { name: true } },
            },
        });
    }
};
exports.RepairsController = RepairsController;
__decorate([
    (0, common_1.Get)('impact'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], RepairsController.prototype, "getCommunityImpact", null);
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, CreateRepairLogDto]),
    __metadata("design:returntype", void 0)
], RepairsController.prototype, "create", null);
exports.RepairsController = RepairsController = __decorate([
    (0, common_1.Controller)('repairs'),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], RepairsController);
//# sourceMappingURL=repairs.controller.js.map
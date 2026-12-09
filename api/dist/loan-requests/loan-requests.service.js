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
exports.LoanRequestsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
const late_fee_calculator_1 = require("./late-fee-calculator");
let LoanRequestsService = class LoanRequestsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(userId, toolId, dueDate) {
        const tool = await this.prisma.tool.findUnique({ where: { id: toolId } });
        if (!tool)
            throw new common_1.NotFoundException(`Tool #${toolId} not found`);
        if (tool.availableUnits < 1) {
            throw new common_1.BadRequestException(`"${tool.name}" has no available units right now`);
        }
        const defaultDue = new Date();
        defaultDue.setDate(defaultDue.getDate() + 7);
        return this.prisma.loanRequest.create({
            data: {
                userId,
                toolId: tool.id,
                toolName: tool.name,
                toolBrand: tool.brand,
                co2SavedSnapshot: tool.co2SavedKg,
                status: client_1.LoanStatus.REQUESTED,
                dueDate: dueDate ? new Date(dueDate) : defaultDue,
            },
            include: { user: { select: { id: true, name: true, email: true } }, tool: true },
        });
    }
    findAll() {
        return this.prisma.loanRequest.findMany({
            include: { user: { select: { id: true, name: true, email: true } }, tool: true },
            orderBy: { requestDate: 'desc' },
        });
    }
    findByUser(userId) {
        return this.prisma.loanRequest.findMany({
            where: { userId },
            include: { tool: true },
            orderBy: { requestDate: 'desc' },
        });
    }
    async updateStatus(id, status, returnDateInput) {
        const existing = await this.prisma.loanRequest.findUnique({ where: { id } });
        if (!existing)
            throw new common_1.NotFoundException(`Loan request #${id} not found`);
        const dueDate = existing.dueDate ?? new Date();
        let returnDate = existing.returnDate;
        let lateFee = existing.lateFee;
        if (status === client_1.LoanStatus.RETURNED) {
            returnDate = returnDateInput ? new Date(returnDateInput) : new Date();
            lateFee = (0, late_fee_calculator_1.calculateLateFee)(dueDate, returnDate);
        }
        const wasCheckedOut = existing.status === client_1.LoanStatus.APPROVED || existing.status === client_1.LoanStatus.OVERDUE;
        const willBeCheckedOut = status === client_1.LoanStatus.APPROVED;
        return this.prisma.$transaction(async (tx) => {
            if (!wasCheckedOut && willBeCheckedOut) {
                const tool = await tx.tool.findUnique({ where: { id: existing.toolId } });
                if (!tool || tool.availableUnits < 1) {
                    throw new common_1.BadRequestException('No available units left to approve');
                }
                await tx.tool.update({
                    where: { id: existing.toolId },
                    data: { availableUnits: { decrement: 1 } },
                });
            }
            else if (wasCheckedOut && status === client_1.LoanStatus.RETURNED) {
                await tx.tool.update({
                    where: { id: existing.toolId },
                    data: { availableUnits: { increment: 1 } },
                });
            }
            return tx.loanRequest.update({
                where: { id },
                data: { status, returnDate, lateFee },
                include: { user: { select: { id: true, name: true, email: true } }, tool: true },
            });
        });
    }
};
exports.LoanRequestsService = LoanRequestsService;
exports.LoanRequestsService = LoanRequestsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], LoanRequestsService);
//# sourceMappingURL=loan-requests.service.js.map
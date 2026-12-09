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
exports.ReservationsService = void 0;
const common_1 = require("@nestjs/common");
const client_1 = require("@prisma/client");
const prisma_service_1 = require("../prisma/prisma.service");
let ReservationsService = class ReservationsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    findWorkstations() {
        return this.prisma.workstation.findMany({ orderBy: { id: 'asc' } });
    }
    async create(userId, dto) {
        if (dto.endTime <= dto.startTime) {
            throw new common_1.BadRequestException('End time must be later than start time');
        }
        const workstation = await this.prisma.workstation.findUnique({
            where: { id: dto.workstationId },
        });
        if (!workstation) {
            throw new common_1.NotFoundException(`Workstation #${dto.workstationId} not found`);
        }
        const conflict = await this.prisma.reservation.findFirst({
            where: {
                workstationId: dto.workstationId,
                date: dto.date,
                status: client_1.ReservationStatus.CONFIRMED,
                startTime: { lt: dto.endTime },
                endTime: { gt: dto.startTime },
            },
        });
        if (conflict) {
            throw new common_1.ConflictException('This workstation bay is already booked for that time slot');
        }
        return this.prisma.reservation.create({
            data: {
                userId,
                workstationId: dto.workstationId,
                date: dto.date,
                startTime: dto.startTime,
                endTime: dto.endTime,
                status: client_1.ReservationStatus.CONFIRMED,
            },
            include: {
                workstation: true,
                user: { select: { id: true, name: true, email: true } },
            },
        });
    }
    findAll() {
        return this.prisma.reservation.findMany({
            include: {
                workstation: true,
                user: { select: { id: true, name: true, email: true } },
            },
            orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
        });
    }
    findByUser(userId) {
        return this.prisma.reservation.findMany({
            where: { userId },
            include: { workstation: true },
            orderBy: [{ date: 'asc' }, { startTime: 'asc' }],
        });
    }
    async cancel(id) {
        const res = await this.prisma.reservation.findUnique({ where: { id } });
        if (!res)
            throw new common_1.NotFoundException(`Reservation #${id} not found`);
        return this.prisma.reservation.update({
            where: { id },
            data: { status: client_1.ReservationStatus.CANCELLED },
            include: { workstation: true },
        });
    }
};
exports.ReservationsService = ReservationsService;
exports.ReservationsService = ReservationsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReservationsService);
//# sourceMappingURL=reservations.service.js.map
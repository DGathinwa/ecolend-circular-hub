// api/src/loan-requests/loan-requests.service.ts
import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { LoanStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { calculateLateFee } from './late-fee-calculator';

@Injectable()
export class LoanRequestsService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, toolId: number, dueDate?: string) {
    const tool = await this.prisma.tool.findUnique({ where: { id: toolId } });
    if (!tool) throw new NotFoundException(`Tool #${toolId} not found`);
    if (tool.availableUnits < 1) {
      throw new BadRequestException(`"${tool.name}" has no available units right now`);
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
        status: LoanStatus.REQUESTED,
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

  findByUser(userId: number) {
    return this.prisma.loanRequest.findMany({
      where: { userId },
      include: { tool: true },
      orderBy: { requestDate: 'desc' },
    });
  }

  async updateStatus(id: number, status: LoanStatus, returnDateInput?: string) {
    const existing = await this.prisma.loanRequest.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException(`Loan request #${id} not found`);

    const dueDate = existing.dueDate ?? new Date();
    let returnDate = existing.returnDate;
    let lateFee = existing.lateFee;

    if (status === LoanStatus.RETURNED) {
      returnDate = returnDateInput ? new Date(returnDateInput) : new Date();
      lateFee = calculateLateFee(dueDate, returnDate);
    }

    const wasCheckedOut =
      existing.status === LoanStatus.APPROVED || existing.status === LoanStatus.OVERDUE;
    const willBeCheckedOut = status === LoanStatus.APPROVED;

    return this.prisma.$transaction(async (tx) => {
      if (!wasCheckedOut && willBeCheckedOut) {
        const tool = await tx.tool.findUnique({ where: { id: existing.toolId } });
        if (!tool || tool.availableUnits < 1) {
          throw new BadRequestException('No available units left to approve');
        }
        await tx.tool.update({
          where: { id: existing.toolId },
          data: { availableUnits: { decrement: 1 } },
        });
      } else if (wasCheckedOut && status === LoanStatus.RETURNED) {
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
}
// api/src/loan-requests/loan-requests.controller.ts
import {
  Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Req, UseGuards,
} from '@nestjs/common';
import { LoanStatus } from '@prisma/client';
import { Type } from 'class-transformer';
import { IsDateString, IsEnum, IsInt, IsOptional, Min } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { LoanRequestsService } from './loan-requests.service';

class CreateLoanDto {
  @Type(() => Number) @IsInt() @Min(1) toolId: number;
  @IsOptional() @IsDateString() dueDate?: string;
}

class UpdateLoanDto {
  @IsEnum(LoanStatus) status: LoanStatus;
  @IsOptional() @IsDateString() returnDate?: string;
}

@Controller()
export class LoanRequestsController {
  constructor(private loanRequestsService: LoanRequestsService) {}

  @Post('loan-requests')
  @UseGuards(JwtAuthGuard)
  create(@Req() req: any, @Body() dto: CreateLoanDto) {
    return this.loanRequestsService.create(req.user.userId, dto.toolId, dto.dueDate);
  }

  @Get('loan-requests/my')
  @UseGuards(JwtAuthGuard)
  findMine(@Req() req: any) {
    return this.loanRequestsService.findByUser(req.user.userId);
  }

  @Get(['loan-requests', 'admin/loan-requests'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  findAll() {
    return this.loanRequestsService.findAll();
  }

  @Patch(['loan-requests/:id', 'admin/loan-requests/:id'])
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  updateStatus(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateLoanDto) {
    return this.loanRequestsService.updateStatus(id, dto.status, dto.returnDate);
  }
}
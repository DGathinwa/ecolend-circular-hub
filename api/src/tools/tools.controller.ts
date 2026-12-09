// api/src/tools/tools.controller.ts
import {
  Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, Req, UseGuards,
} from '@nestjs/common';
import { Type } from 'class-transformer';
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from 'class-validator';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { ToolsService } from './tools.service';

class CreateToolDto {
  @IsString() @IsNotEmpty() name: string;
  @IsString() @IsNotEmpty() brand: string;
  @IsString() @IsNotEmpty() serialCode: string;
  @IsString() @IsNotEmpty() description: string;
  @IsOptional() @Type(() => Number) @IsNumber() co2SavedKg?: number;
  @Type(() => Number) @IsInt() @Min(1) totalUnits: number;
  @Type(() => Number) @IsInt() @Min(1) categoryId: number;
}

class CreateReviewDto {
  @Type(() => Number) @IsInt() @Min(1) @Max(5) rating: number;
  @IsString() @IsNotEmpty() comment: string;
}

@Controller()
export class ToolsController {
  constructor(private toolsService: ToolsService) {}

  @Get('categories')
  findCategories() {
    return this.toolsService.findCategories();
  }

  @Get('tools')
  findAll(
    @Query('categoryId') categoryId?: string,
    @Query('search') search?: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.toolsService.findAll({ categoryId, search, page, limit });
  }

  @Get('tools/:id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.toolsService.findOne(id);
  }

  @Post('tools')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  create(@Body() dto: CreateToolDto) {
    return this.toolsService.create(dto);
  }

  @Delete('tools/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.toolsService.remove(id);
  }

  @Post('tools/:id/reviews')
  @UseGuards(JwtAuthGuard)
  addReview(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: any,
    @Body() dto: CreateReviewDto,
  ) {
    return this.toolsService.upsertReview(req.user.userId, id, dto);
  }
}
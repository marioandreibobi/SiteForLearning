import {
  Controller,
  Get,
  Post,
  Put,
  Param,
  Query,
  Body,
  Req,
  UseGuards,
  ParseUUIDPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsEnum,
  IsOptional,
  IsInt,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { OrderStatus, PaymentStatus, Role } from '@prisma/client';
import { Request } from 'express';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

// --- DTOs ---

export class CreateOrderDto {
  @ApiProperty({ description: 'Adresa de livrare', example: 'Str. Exemplu Nr. 1, Bucuresti' })
  @IsString()
  @IsNotEmpty({ message: 'Adresa de livrare este obligatorie' })
  shippingAddress: string;

  @ApiProperty({ description: 'Metoda de plata', example: 'card' })
  @IsString()
  @IsNotEmpty({ message: 'Metoda de plata este obligatorie' })
  paymentMethod: string;
}

export class UpdateOrderStatusDto {
  @ApiProperty({
    description: 'Statusul comenzii',
    enum: OrderStatus,
    example: OrderStatus.CONFIRMED,
  })
  @IsEnum(OrderStatus, { message: 'Status invalid' })
  @IsNotEmpty()
  status: OrderStatus;

  @ApiPropertyOptional({
    description: 'Statusul platii',
    enum: PaymentStatus,
    example: PaymentStatus.PAID,
  })
  @IsOptional()
  @IsEnum(PaymentStatus, { message: 'Status plata invalid' })
  paymentStatus?: PaymentStatus;
}

export class PaginationQueryDto {
  @ApiPropertyOptional({ description: 'Numarul paginii', default: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiPropertyOptional({ description: 'Numar de rezultate per pagina', default: 10, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;
}

export class AdminOrdersQueryDto extends PaginationQueryDto {
  @ApiPropertyOptional({
    description: 'Filtru dupa status',
    enum: OrderStatus,
  })
  @IsOptional()
  @IsEnum(OrderStatus, { message: 'Status invalid' })
  status?: OrderStatus;
}

// --- User Orders Controller ---

@ApiTags('Orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @ApiOperation({ summary: 'Obtine comenzile utilizatorului curent' })
  @ApiResponse({ status: 200, description: 'Lista de comenzi paginata' })
  async findUserOrders(
    @Req() req: Request,
    @Query() query: PaginationQueryDto,
  ) {
    const user = req.user as { id: string };
    return this.ordersService.findUserOrders(user.id, query.page, query.limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtine detaliile unei comenzi' })
  @ApiResponse({ status: 200, description: 'Detalii comanda' })
  @ApiResponse({ status: 404, description: 'Comanda nu a fost gasita' })
  @ApiResponse({ status: 403, description: 'Acces interzis' })
  async findOne(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: Request,
  ) {
    const user = req.user as { id: string };
    return this.ordersService.findOne(id, user.id);
  }

  @Post()
  @ApiOperation({ summary: 'Plaseaza o comanda noua din cosul de cumparaturi' })
  @ApiResponse({ status: 201, description: 'Comanda creata cu succes' })
  @ApiResponse({ status: 400, description: 'Cos gol sau stoc insuficient' })
  async create(
    @Req() req: Request,
    @Body() dto: CreateOrderDto,
  ) {
    const user = req.user as { id: string };
    return this.ordersService.create(user.id, dto);
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Anuleaza o comanda' })
  @ApiResponse({ status: 200, description: 'Comanda anulata cu succes' })
  @ApiResponse({ status: 400, description: 'Comanda nu poate fi anulata' })
  @ApiResponse({ status: 404, description: 'Comanda nu a fost gasita' })
  @ApiResponse({ status: 403, description: 'Acces interzis' })
  async cancelOrder(
    @Param('id', ParseUUIDPipe) id: string,
    @Req() req: Request,
  ) {
    const user = req.user as { id: string };
    return this.ordersService.cancelOrder(id, user.id);
  }
}

// --- Admin Orders Controller ---

@ApiTags('Admin Orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(Role.ADMIN)
@Controller('api/admin/orders')
export class AdminOrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Get()
  @ApiOperation({ summary: 'Obtine toate comenzile (admin)' })
  @ApiResponse({ status: 200, description: 'Lista de comenzi paginata' })
  async findAll(@Query() query: AdminOrdersQueryDto) {
    return this.ordersService.findAllAdmin(
      query.page,
      query.limit,
      query.status,
    );
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizeaza statusul unei comenzi (admin)' })
  @ApiResponse({ status: 200, description: 'Comanda actualizata cu succes' })
  @ApiResponse({ status: 404, description: 'Comanda nu a fost gasita' })
  async updateStatus(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateOrderStatusDto,
  ) {
    return this.ordersService.updateStatusAdmin(id, dto);
  }
}

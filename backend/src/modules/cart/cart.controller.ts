import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  UseGuards,
  Req,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsInt, Min } from 'class-validator';
import { Type } from 'class-transformer';
import { Request } from 'express';
import { CartService } from './cart.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

// --- DTOs ---

export class AddToCartDto {
  @ApiProperty({ description: 'ID-ul produsului', example: 'uuid-produs' })
  @IsString()
  @IsNotEmpty({ message: 'ID-ul produsului este obligatoriu' })
  productId: string;

  @ApiProperty({ description: 'Cantitate', example: 1, minimum: 1 })
  @IsInt({ message: 'Cantitatea trebuie sa fie un numar intreg' })
  @Min(1, { message: 'Cantitatea minima este 1' })
  @Type(() => Number)
  quantity: number;
}

export class UpdateCartItemDto {
  @ApiProperty({
    description: 'Cantitate noua (0 pentru stergere)',
    example: 2,
    minimum: 0,
  })
  @IsInt({ message: 'Cantitatea trebuie sa fie un numar intreg' })
  @Min(0, { message: 'Cantitatea nu poate fi negativa' })
  @Type(() => Number)
  quantity: number;
}

// --- Controller ---

@ApiTags('Cart')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('api/cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Get()
  @ApiOperation({ summary: 'Obtine cosul utilizatorului curent' })
  @ApiResponse({ status: 200, description: 'Cosul de cumparaturi' })
  @ApiResponse({ status: 401, description: 'Neautorizat' })
  async getCart(@Req() req: Request) {
    const user = req.user as { id: string };
    return this.cartService.getCart(user.id);
  }

  @Post('items')
  @ApiOperation({ summary: 'Adauga un produs in cos' })
  @ApiResponse({ status: 201, description: 'Produs adaugat in cos' })
  @ApiResponse({ status: 400, description: 'Date invalide sau stoc insuficient' })
  @ApiResponse({ status: 401, description: 'Neautorizat' })
  @ApiResponse({ status: 404, description: 'Produs negasit' })
  async addItem(@Req() req: Request, @Body() dto: AddToCartDto) {
    const user = req.user as { id: string };
    return this.cartService.addItem(user.id, dto);
  }

  @Put('items/:id')
  @ApiOperation({ summary: 'Actualizeaza cantitatea unui element din cos' })
  @ApiResponse({ status: 200, description: 'Element actualizat' })
  @ApiResponse({ status: 400, description: 'Date invalide sau stoc insuficient' })
  @ApiResponse({ status: 401, description: 'Neautorizat' })
  @ApiResponse({ status: 404, description: 'Element negasit in cos' })
  async updateItem(
    @Req() req: Request,
    @Param('id') itemId: string,
    @Body() dto: UpdateCartItemDto,
  ) {
    const user = req.user as { id: string };
    return this.cartService.updateItem(user.id, itemId, dto);
  }

  @Delete('items/:id')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Sterge un element din cos' })
  @ApiResponse({ status: 200, description: 'Element sters din cos' })
  @ApiResponse({ status: 401, description: 'Neautorizat' })
  @ApiResponse({ status: 404, description: 'Element negasit in cos' })
  async removeItem(@Req() req: Request, @Param('id') itemId: string) {
    const user = req.user as { id: string };
    return this.cartService.removeItem(user.id, itemId);
  }

  @Delete()
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Goleste cosul de cumparaturi' })
  @ApiResponse({ status: 200, description: 'Cosul a fost golit' })
  @ApiResponse({ status: 401, description: 'Neautorizat' })
  async clearCart(@Req() req: Request) {
    const user = req.user as { id: string };
    return this.cartService.clearCart(user.id);
  }
}

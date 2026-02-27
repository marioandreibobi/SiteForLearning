import {
  Controller,
  Get,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsOptional,
  IsString,
  IsEmail,
  IsEnum,
  IsInt,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { Request } from 'express';
import { Role } from '@prisma/client';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../../common/decorators/roles.decorator';

// --- DTOs ---

export class UpdateProfileDto {
  @ApiProperty({ required: false, example: 'Ion' })
  @IsOptional()
  @IsString()
  firstName?: string;

  @ApiProperty({ required: false, example: 'Popescu' })
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiProperty({ required: false, example: 'ion@example.com' })
  @IsOptional()
  @IsEmail({}, { message: 'Adresa de email nu este valida' })
  email?: string;
}

export class AdminUpdateUserDto {
  @ApiProperty({ required: false, example: 'Ion' })
  @IsOptional()
  @IsString()
  firstName?: string;

  @ApiProperty({ required: false, example: 'Popescu' })
  @IsOptional()
  @IsString()
  lastName?: string;

  @ApiProperty({ required: false, example: 'ion@example.com' })
  @IsOptional()
  @IsEmail({}, { message: 'Adresa de email nu este valida' })
  email?: string;

  @ApiProperty({ required: false, enum: Role, example: Role.CUSTOMER })
  @IsOptional()
  @IsEnum(Role, { message: 'Rolul trebuie sa fie CUSTOMER, ADMIN sau MANAGER' })
  role?: Role;
}

export class PaginationQueryDto {
  @ApiProperty({ required: false, default: 1, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  page?: number = 1;

  @ApiProperty({ required: false, default: 10, minimum: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  limit?: number = 10;
}

// --- User Controller (authenticated users) ---

@ApiTags('Users')
@Controller('api/users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtine profilul utilizatorului curent' })
  @ApiResponse({ status: 200, description: 'Profil utilizator cu adrese' })
  @ApiResponse({ status: 401, description: 'Neautorizat' })
  async getProfile(@Req() req: Request) {
    const user = req.user as { id: string };
    return this.usersService.getProfile(user.id);
  }

  @Put('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Actualizeaza profilul utilizatorului curent' })
  @ApiResponse({ status: 200, description: 'Profil actualizat cu succes' })
  @ApiResponse({ status: 401, description: 'Neautorizat' })
  @ApiResponse({ status: 409, description: 'Email deja folosit' })
  async updateProfile(@Req() req: Request, @Body() dto: UpdateProfileDto) {
    const user = req.user as { id: string };
    return this.usersService.updateProfile(user.id, dto);
  }
}

// --- Admin Users Controller ---

@ApiTags('Admin - Users')
@Controller('api/admin/users')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth()
export class AdminUsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Lista paginata de utilizatori (admin)' })
  @ApiResponse({ status: 200, description: 'Lista utilizatori' })
  @ApiResponse({ status: 403, description: 'Acces interzis' })
  async findAll(@Query() query: PaginationQueryDto) {
    return this.usersService.findAll(query.page, query.limit);
  }

  @Get(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Detalii utilizator dupa ID (admin)' })
  @ApiResponse({ status: 200, description: 'Detalii utilizator' })
  @ApiResponse({ status: 404, description: 'Utilizator negasit' })
  @ApiResponse({ status: 403, description: 'Acces interzis' })
  async findOne(@Param('id') id: string) {
    return this.usersService.findOne(id);
  }

  @Put(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Actualizeaza utilizator (admin)' })
  @ApiResponse({ status: 200, description: 'Utilizator actualizat' })
  @ApiResponse({ status: 404, description: 'Utilizator negasit' })
  @ApiResponse({ status: 409, description: 'Email deja folosit' })
  @ApiResponse({ status: 403, description: 'Acces interzis' })
  async update(@Param('id') id: string, @Body() dto: AdminUpdateUserDto) {
    return this.usersService.update(id, dto);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Sterge utilizator (admin)' })
  @ApiResponse({ status: 200, description: 'Utilizator sters' })
  @ApiResponse({ status: 404, description: 'Utilizator negasit' })
  @ApiResponse({ status: 403, description: 'Acces interzis' })
  async remove(@Param('id') id: string) {
    return this.usersService.remove(id);
  }
}

import {
  Controller,
  Post,
  Body,
  Get,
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
import { Request } from 'express';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@ApiTags('Auth')
@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Inregistrare utilizator nou' })
  @ApiResponse({ status: 201, description: 'Utilizator creat cu succes' })
  @ApiResponse({ status: 409, description: 'Email deja folosit' })
  async register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Autentificare utilizator' })
  @ApiResponse({ status: 200, description: 'Login reusit' })
  @ApiResponse({ status: 401, description: 'Credentiale invalide' })
  async login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Reimprospatare token' })
  @ApiResponse({ status: 200, description: 'Token reimprospatatat' })
  @ApiResponse({ status: 401, description: 'Refresh token invalid' })
  async refresh(@Body() dto: RefreshTokenDto) {
    return this.authService.refreshToken(dto.refreshToken);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Deconectare' })
  @ApiResponse({ status: 200, description: 'Deconectat cu succes' })
  async logout() {
    // Client-side: delete tokens from storage
    return { message: 'Deconectat cu succes' };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Obtine profilul utilizatorului curent' })
  @ApiResponse({ status: 200, description: 'Profil utilizator' })
  async getMe(@Req() req: Request) {
    const user = req.user as { id: string };
    return this.authService.getMe(user.id);
  }
}

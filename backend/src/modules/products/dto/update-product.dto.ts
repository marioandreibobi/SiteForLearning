import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNumber, IsOptional, IsArray, IsBoolean, Min } from 'class-validator';

export class UpdateProductDto {
  @ApiPropertyOptional({ example: 'Tricou bumbac organic v2' })
  @IsString()
  @IsOptional()
  name?: string;

  @ApiPropertyOptional({ example: 'Descriere actualizata' })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({ example: 99.99 })
  @IsNumber({}, { message: 'Pretul trebuie sa fie un numar' })
  @Min(0, { message: 'Pretul nu poate fi negativ' })
  @IsOptional()
  price?: number;

  @ApiPropertyOptional({ example: 50 })
  @IsNumber({}, { message: 'Stocul trebuie sa fie un numar' })
  @Min(0, { message: 'Stocul nu poate fi negativ' })
  @IsOptional()
  stock?: number;

  @ApiPropertyOptional({ example: 'Imbracaminte' })
  @IsString()
  @IsOptional()
  category?: string;

  @ApiPropertyOptional({
    example: ['https://example.com/image1.jpg'],
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];

  @ApiPropertyOptional({ example: true })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}

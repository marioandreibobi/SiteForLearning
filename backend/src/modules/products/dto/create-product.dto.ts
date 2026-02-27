import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsArray,
  Min,
} from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Tricou bumbac organic' })
  @IsString()
  @IsNotEmpty({ message: 'Numele produsului este obligatoriu' })
  name: string;

  @ApiProperty({ example: 'Tricou din bumbac 100% organic', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: 89.99 })
  @IsNumber({}, { message: 'Pretul trebuie sa fie un numar' })
  @Min(0, { message: 'Pretul nu poate fi negativ' })
  @IsNotEmpty({ message: 'Pretul este obligatoriu' })
  price: number;

  @ApiProperty({ example: 100 })
  @IsNumber({}, { message: 'Stocul trebuie sa fie un numar' })
  @Min(0, { message: 'Stocul nu poate fi negativ' })
  @IsNotEmpty({ message: 'Stocul este obligatoriu' })
  stock: number;

  @ApiProperty({ example: 'Imbracaminte' })
  @IsString()
  @IsNotEmpty({ message: 'Categoria este obligatorie' })
  category: string;

  @ApiProperty({
    example: ['https://example.com/image1.jpg'],
    required: false,
    type: [String],
  })
  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  images?: string[];
}

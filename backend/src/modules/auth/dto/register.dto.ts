import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString, MinLength, Matches } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'ion@example.com' })
  @IsEmail({}, { message: 'Email invalid' })
  @IsNotEmpty({ message: 'Email-ul este obligatoriu' })
  email: string;

  @ApiProperty({ example: 'Parola123!' })
  @IsString()
  @MinLength(8, { message: 'Parola trebuie sa aiba minim 8 caractere' })
  @Matches(/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/, {
    message:
      'Parola trebuie sa contina: litera mare, litera mica, cifra si caracter special',
  })
  password: string;

  @ApiProperty({ example: 'Ion' })
  @IsString()
  @IsNotEmpty({ message: 'Prenumele este obligatoriu' })
  firstName: string;

  @ApiProperty({ example: 'Popescu' })
  @IsString()
  @IsNotEmpty({ message: 'Numele este obligatoriu' })
  lastName: string;
}

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  Matches,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Diop', description: 'Nom de famille' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  lastName: string;

  @ApiProperty({ example: 'Awa', description: 'Prénom' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  firstName: string;

  @ApiProperty({
    example: '+221771234567',
    description: 'Numéro de téléphone (format international, unique)',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^\+?[0-9]{8,15}$/, {
    message: 'phone doit contenir 8 à 15 chiffres, avec un + optionnel au début',
  })
  phone: string;

  @ApiPropertyOptional({
    example: 'awa@example.com',
    description: 'Adresse e-mail facultative et unique',
  })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiProperty({
    example: 'motdepasse123',
    minLength: 8,
    description: 'Mot de passe (8 caractères minimum)',
  })
  @IsString()
  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(72)
  password: string;
}
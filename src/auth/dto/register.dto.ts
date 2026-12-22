import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, Matches, IsString, MaxLength, MinLength } from 'class-validator';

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

  @ApiProperty({ example: '+221771234567', description: 'Numéro de téléphone (format international, unique)' })
  @Matches(/^\+?[0-9]{8,15}$/, { message: 'phone doit contenir 8 à 15 chiffres, avec un + optionnel au début' })
  phone: string;

  @ApiProperty({ example: 'awa@example.com', description: 'Adresse e-mail (unique)' })
  @IsEmail()
  email?: string;

  @ApiProperty({ example: 'motdepasse123', minLength: 8, description: 'Mot de passe (8 caractères minimum)' })
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;
}

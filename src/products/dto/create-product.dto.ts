import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, IsUrl, Max, MaxLength, Min } from 'class-validator';

export class CreateProductDto {
  @ApiProperty({ example: 'Casque Bluetooth', maxLength: 200, description: 'Nom du produit' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name: string;

  @ApiProperty({ example: 'Casque sans fil avec réduction de bruit, 30 h d\'autonomie.' })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ example: 'Audio', maxLength: 50, description: 'Catégorie libre (Audio, Informatique, Maison…)' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(50)
  category: string;

  @ApiProperty({ example: 59.9, minimum: 0, description: 'Prix en euros (2 décimales max)' })
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price: number;

  @ApiPropertyOptional({ example: 25, minimum: 0, maximum: 1000000, default: 0, description: 'Quantité en stock' })
  @IsOptional()
  @IsInt()
  @Min(0)
  @Max(1000000)
  stock?: number;

  @ApiPropertyOptional({ example: 'https://picsum.photos/seed/casque/400/400', description: 'URL de l\'image du produit' })
  @IsOptional()
  @IsUrl()
  imageUrl?: string;
}

import { ApiProperty } from '@nestjs/swagger';

export class ProductDto {
  @ApiProperty({ example: '8d1f5c2e-6b7a-4c3d-9e0f-1a2b3c4d5e6f', format: 'uuid' })
  id: string;

  @ApiProperty({ example: 'Casque Bluetooth' })
  name: string;

  @ApiProperty({ example: 'Casque sans fil avec réduction de bruit, 30 h d\'autonomie.' })
  description: string;

  @ApiProperty({ example: 'Audio' })
  category: string;

  @ApiProperty({ example: 59.9, description: 'Prix en euros' })
  price: number;

  @ApiProperty({ example: 25, description: 'Quantité en stock' })
  stock: number;

  @ApiProperty({ example: 'https://picsum.photos/seed/casque/400/400', nullable: true, type: String })
  imageUrl: string | null;

  @ApiProperty({ example: '3f0c1d6e-8a52-4b0a-9d5e-1c2f3a4b5c6d', format: 'uuid', nullable: true, type: String, description: 'Id de l\'utilisateur qui a ajouté le produit (null pour les produits de démo)' })
  createdBy: string | null;

  @ApiProperty({ example: '2026-01-15T10:30:00.000Z', format: 'date-time' })
  createdAt: Date;
}

export class PaginationMetaDto {
  @ApiProperty({ example: 42, description: 'Nombre total de produits correspondant à la recherche' })
  total: number;

  @ApiProperty({ example: 1 })
  page: number;

  @ApiProperty({ example: 10 })
  limit: number;

  @ApiProperty({ example: 5 })
  totalPages: number;
}

export class ProductListResponseDto {
  @ApiProperty({ type: [ProductDto] })
  data: ProductDto[];

  @ApiProperty({ type: PaginationMetaDto })
  meta: PaginationMetaDto;
}

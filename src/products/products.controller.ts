import { Body, Controller, Get, Param, ParseUUIDPipe, Post, Query, Req, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { ErrorResponseDto } from '../common/error-response.dto.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { ListProductsQueryDto } from './dto/list-products-query.dto.js';
import { ProductDto, ProductListResponseDto } from './dto/product.dto.js';
import { ProductsService } from './products.service.js';

@ApiTags('Products')
@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  @ApiOperation({
    summary: 'Lister les produits',
    description: 'Route publique. Supporte la recherche (nom), le filtre par catégorie et la pagination.',
  })
  @ApiOkResponse({ type: ProductListResponseDto })
  @ApiBadRequestResponse({ type: ErrorResponseDto, description: 'Paramètre de requête invalide (ex: limit > 50)' })
  findAll(@Query() query: ListProductsQueryDto) {
    return this.products.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d\'un produit', description: 'Route publique.' })
  @ApiParam({ name: 'id', format: 'uuid', description: 'Identifiant du produit' })
  @ApiOkResponse({ type: ProductDto })
  @ApiBadRequestResponse({ type: ErrorResponseDto, description: 'L\'identifiant n\'est pas un UUID valide' })
  @ApiNotFoundResponse({ type: ErrorResponseDto, description: 'Aucun produit avec cet identifiant' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.products.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth('access-token')
  @ApiOperation({ summary: 'Ajouter un produit', description: 'Réservé aux utilisateurs connectés (en-tête `Authorization: Bearer <token>`).' })
  @ApiCreatedResponse({ type: ProductDto, description: 'Produit créé' })
  @ApiBadRequestResponse({ type: ErrorResponseDto, description: 'Données invalides' })
  @ApiUnauthorizedResponse({ type: ErrorResponseDto, description: 'Token manquant, invalide ou expiré' })
  create(@Body() dto: CreateProductDto, @Req() req: { user: { id: string } }) {
    return this.products.create(dto, req.user.id);
  }
}

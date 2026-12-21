import { Injectable, NotFoundException, OnApplicationBootstrap } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ILike, Repository } from 'typeorm';
import { CreateProductDto } from './dto/create-product.dto.js';
import { ListProductsQueryDto } from './dto/list-products-query.dto.js';
import { Product } from './product.entity.js';

const img = (seed: string) => `https://picsum.photos/seed/${seed}/400/400`;

const SEED: Partial<Product>[] = [
  { name: 'Casque Bluetooth', category: 'Audio', price: 59.9, stock: 25, description: 'Casque sans fil avec réduction de bruit, 30 h d\'autonomie.', imageUrl: img('casque') },
  { name: 'Enceinte portable', category: 'Audio', price: 39.5, stock: 40, description: 'Enceinte étanche avec 12 h d\'autonomie.', imageUrl: img('enceinte') },
  { name: 'Clavier mécanique', category: 'Informatique', price: 74, stock: 15, description: 'Clavier mécanique rétroéclairé, switches rouges.', imageUrl: img('clavier') },
  { name: 'Souris sans fil', category: 'Informatique', price: 24.9, stock: 60, description: 'Souris ergonomique, 1600 DPI, USB-C.', imageUrl: img('souris') },
  { name: 'Écran 27 pouces', category: 'Informatique', price: 219, stock: 8, description: 'Écran QHD IPS 27", 75 Hz.', imageUrl: img('ecran') },
  { name: 'Lampe de bureau LED', category: 'Maison', price: 29, stock: 33, description: 'Lampe réglable, 3 températures de couleur.', imageUrl: img('lampe') },
  { name: 'Bouteille isotherme', category: 'Maison', price: 18, stock: 100, description: 'Acier inoxydable, garde le chaud 12 h et le froid 24 h.', imageUrl: img('bouteille') },
  { name: 'Sac à dos 25 L', category: 'Accessoires', price: 45, stock: 0, description: 'Sac résistant à l\'eau avec compartiment pour ordinateur 15".', imageUrl: img('sac') },
];

@Injectable()
export class ProductsService implements OnApplicationBootstrap {
  constructor(@InjectRepository(Product) private readonly repo: Repository<Product>) {}

  /** Insère quelques produits au premier démarrage pour que les apprenants aient des données. */
  async onApplicationBootstrap() {
    if ((await this.repo.count()) === 0) {
      await this.repo.save(SEED.map((p) => this.repo.create(p)));
    }
  }

  async findAll({ search, category, page, limit }: ListProductsQueryDto) {
    const where = {
      ...(category ? { category } : {}),
      ...(search ? { name: ILike(`%${search}%`) } : {}),
    };
    const [data, total] = await this.repo.findAndCount({
      where,
      order: { createdAt: 'DESC', name: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { data, meta: { total, page, limit, totalPages: Math.ceil(total / limit) } };
  }

  async findOne(id: string) {
    const product = await this.repo.findOne({ where: { id } });
    if (!product) throw new NotFoundException(`Produit ${id} introuvable`);
    return product;
  }

  create(dto: CreateProductDto, userId: string) {
    return this.repo.save(
      this.repo.create({
        ...dto,
        stock: dto.stock ?? 0,
        imageUrl: dto.imageUrl ?? null,
        createdBy: userId,
      }),
    );
  }
}

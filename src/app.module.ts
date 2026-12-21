import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module.js';
import { ProductsModule } from './products/products.module.js';
import { UsersModule } from './users/users.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        // Supabase = PostgreSQL hébergé : connexion via DATABASE_URL (comme moni_back).
        url: config.getOrThrow<string>('DATABASE_URL'),
        // Supabase impose TLS ; DB_SSL=false pour un Postgres local.
        ssl: config.get<string>('DB_SSL', 'true') === 'false' ? false : { rejectUnauthorized: false },
        autoLoadEntities: true,
        // Pratique en formation : le schéma est créé automatiquement.
        // À remplacer par des migrations en production.
        synchronize: true,
      }),
    }),
    UsersModule,
    AuthModule,
    ProductsModule,
  ],
})
export class AppModule {}

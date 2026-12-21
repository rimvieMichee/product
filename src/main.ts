import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Toutes les routes sont préfixées par /api
  app.setGlobalPrefix('api');
  // Autorise les appels depuis Flutter Web / un autre domaine
  app.enableCors();
  // Valide automatiquement les corps de requête (class-validator)
  app.useGlobalPipes(
    new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true, transform: true }),
  );

  const config = new DocumentBuilder()
    .setTitle('Shop API')
    .setDescription(
      [
        'API REST pédagogique pour apprendre l\'**intégration d\'API dans Flutter**.',
        '',
        '### Parcours conseillé',
        '1. `POST /api/auth/register` : créer un compte (renvoie déjà un token).',
        '2. `POST /api/auth/login` : se connecter et récupérer le `accessToken` (JWT).',
        '3. `GET /api/products` : lister les produits (public, avec recherche et pagination).',
        '4. `GET /api/products/{id}` : détail d\'un produit (public).',
        '5. `POST /api/products` : ajouter un produit (**token requis**).',
        '',
        '### Authentification',
        'Cliquez sur **Authorize** et collez le `accessToken` (sans le mot `Bearer`).',
        'Côté Flutter, envoyez l\'en-tête `Authorization: Bearer <accessToken>`.',
        '',
        '### Format des erreurs',
        'Toutes les erreurs ont la forme `{ "statusCode": 400, "message": "...", "error": "Bad Request" }`.',
        'Pour une erreur de validation (400), `message` est un **tableau** de chaînes.',
      ].join('\n'),
    )
    .setVersion('1.0')
    .addBearerAuth(
      { type: 'http', scheme: 'bearer', bearerFormat: 'JWT', description: 'JWT obtenu via /auth/login ou /auth/register' },
      'access-token',
    )
    .addTag('Auth', 'Création de compte et connexion')
    .addTag('Products', 'Catalogue de produits')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document, {
    jsonDocumentUrl: 'docs-json',
    swaggerOptions: { persistAuthorization: true },
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`API:     http://localhost:${port}/api`);
  console.log(`Swagger: http://localhost:${port}/docs`);
}
await bootstrap();

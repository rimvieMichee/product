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
        'WISE FORMATION API REST pour apprendre l\'**intégration d\'API dans Flutter**.',
        '',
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
  SwaggerModule.setup('api-docs', app, document, {
    jsonDocumentUrl: 'api-docs-json',
    swaggerOptions: { persistAuthorization: true },
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);
  console.log(`API:     http://localhost:${port}/api`);
  console.log(`Swagger: http://localhost:${port}/api-docs`);
}
await bootstrap();

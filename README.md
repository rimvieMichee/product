# Shop API (NestJS + PostgreSQL)

API pédagogique pour apprendre l'intégration d'API en Flutter.

| Méthode | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | – | Créer un compte (renvoie un token) |
| POST | `/api/auth/login` | – | Se connecter (renvoie un token) |
| GET | `/api/products` | – | Lister (`search`, `category`, `page`, `limit`) |
| GET | `/api/products/:id` | – | Détail d'un produit |
| POST | `/api/products` | Bearer | Ajouter un produit |

Swagger : http://localhost:3000/api-docs (JSON OpenAPI : `/api-docs-json`).

## Démarrage

```bash
# La base est sur Supabase (DATABASE_URL dans .env), pas besoin de Docker
npm install
npm run start:dev
```

Au premier lancement, la table est créée et 8 produits de démo sont insérés.

## Config (`.env`)
`PORT`, `DATABASE_URL` (Supabase, session pooler), `JWT_SECRET` (voir `.env.example`).

## Côté Flutter
- Émulateur Android : l'hôte est `http://10.0.2.2:3000/api` (et non `localhost`).
- Simulateur iOS / Web : `http://localhost:3000/api`.
- Après login : header `Authorization: Bearer <accessToken>` (valable 1 h).
- Erreurs : `{ statusCode, message, error }` ; en 400 de validation, `message` est une liste.

> `synchronize: true` (TypeORM) est activé pour simplifier la formation ; utiliser des migrations en production.

# Fiqih Class 8 API

REST API for the Fiqih (Islamic Jurisprudence) Class 8 Learning Management System — built with **Express + TypeScript** following **Clean Architecture** and **SOLID** principles.

## Architecture

```
src/
├── config/            # Environment & database configuration
├── domain/            # Enterprise business rules (entities, repository contracts)
├── application/       # Application business rules (use cases, DTOs, service interfaces)
├── infrastructure/    # Frameworks & drivers (Mongoose, JWT, Cloudinary implementations)
├── presentation/      # Interface adapters (controllers, routes, middlewares, validators)
├── shared/            # Cross-cutting concerns (errors, types)
├── container.ts       # Dependency injection container
├── app.ts             # Express application setup
└── server.ts          # Entry point
```

### Dependency Rule

```
Presentation → Application → Domain
                    ↑
Infrastructure ─────┘
```

Inner layers never depend on outer layers. The domain layer has zero external dependencies.

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env
# Edit .env with your values

# Development
npm run dev

# Build & run production
npm run build
npm start
```

## Tech Stack

- **Runtime**: Node.js ≥18
- **Framework**: Express 4
- **Language**: TypeScript 5 (strict mode)
- **Database**: MongoDB via Mongoose 8
- **Auth**: JWT (access + refresh tokens) + bcrypt
- **Validation**: Zod
- **File Storage**: Cloudinary

# Guardian Backend API

![NestJS](https://img.shields.io/badge/NestJS-Framework-e0234e) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6) ![JWT](https://img.shields.io/badge/JWT-Auth-000000)

## Descripcion
API para proteger el flujo de onboarding de un Banco Digital. Implementada con NestJS y TypeScript, con arquitectura modular (`AuthModule`, `ProductsModule`, `OnboardingModule`). Incluye autenticacion JWT (Passport Strategy), validacion estricta con DTOs y `class-validator`, y persistencia simulada en memoria mediante arrays.

## Stack
- NestJS
- TypeScript
- JWT + Passport
- class-validator

## Instalacion
```bash
npm install
```

## Ejecucion
```bash
npm run start:dev
```
La API corre en `http://localhost:3000`.

## Seguridad
- JWT con expiracion de 5 minutos.
- Rutas protegidas con `Bearer Token`.

## Endpoints principales
| Metodo | Endpoint | Acceso | Descripcion |
| --- | --- | --- | --- |
| POST | `/auth/login` | Publico | Autenticacion y emision de JWT |
| GET | `/products` | Publico | Consulta de productos |
| POST | `/onboarding` | Privado (Bearer Token) | Registro de onboarding |
| GET | `/health` | Publico | Health check |

## Credenciales de prueba
| Usuario | Contrasena |
| --- | --- |
| `demo` | `demo` |

## Estructura principal
```text
src/
└─ modules/
   ├─ auth/
   ├─ onboarding/
   └─ products/
```

## Autor
German Dario Castro Florez

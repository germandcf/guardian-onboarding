# ️ Guardian Onboarding Solution
**Solución Full Stack** | Banco Digital
Solución integral para asegurar y agilizar el proceso de *onboarding* de clientes bancarios. Combina una autenticación robusta (JWT) en el backend con una interfaz de usuario moderna y reactiva.

**Backend** 
![Backend](https://img.shields.io/badge/Backend-NestJS-e0234e) ![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178c6) ![JWT](https://img.shields.io/badge/JWT-Auth-000000) ![Passport](https://img.shields.io/badge/Passport-Strategy-34a853) ![Class-Validator](https://img.shields.io/badge/Class--Validator-DTO-5c6bc0)

**Frontend**
![Frontend](https://img.shields.io/badge/Next.js-App%20Router-black) ![React](https://img.shields.io/badge/React-18-61dafb) ![Tailwind](https://img.shields.io/badge/TailwindCSS-Utility-38bdf8) ![Lucide](https://img.shields.io/badge/Lucide-Icons-111827)

# Arquitectura del Sistema
El Frontend (**Next.js**) consume la API REST del Backend (**NestJS**). El repositorio está estructurado como un **Monorepo** que contiene dos aplicaciones independientes que deben ejecutarse en paralelo para habilitar el flujo completo.

| Módulo | Carpeta | Tecnología | Puerto | Descripción |
| :--- | :--- | :--- | :--- | :--- |
| **Backend** | `guardian-onboarding/` | **NestJS** | `3000` | API REST, Autenticación, Lógica de Negocio. |
| **Frontend** | `guardian-frontend/` | **Next.js** | `3001` | Interfaz de Usuario, Cliente HTTP. |

## Guía de Instalación Rápida
Para ejecutar el proyecto, necesitarás abrir **dos terminales** diferentes.

### Paso Previo: Clonar
git clone [https://github.com/germandcf/guardian-onboarding.git](https://github.com/germandcf/guardian-onboarding.git)
cd guardian-onboarding

## Guia de Instalacion Rapida
| Terminal 1 (Backend) | Terminal 2 (Frontend) |
| --- | --- |
| `cd guardian-backend` | `cd guardian-frontend` |
| `npm install` | `npm install` |
| `npm run start:dev` | `npm run dev` |
| Puerto `3000` | Puerto `3001` |

## Credenciales de Acceso
| Usuario | Contrasena |
| --- | --- |
| `demo` | `demo` |

## Estructura de Carpetas

guardian-backend/
├─ src/
│  └─ modules/
│     ├─ auth/
│     │  ├─ auth.controller.ts
│     │  ├─ auth.module.ts
│     │  ├─ auth.service.ts
│     │  ├─ jwt.strategy.ts
│     │  └─ dto/
│     │     └─ login-auth.dto.ts
│     ├─ onboarding/
│     │  ├─ onboarding.controller.ts
│     │  ├─ onboarding.module.ts
│     │  ├─ onboarding.service.ts
│     │  └─ dto/
│     │     └─ create-onboarding.dto.ts
│     └─ products/
│        ├─ products.controller.ts
│        ├─ products.module.ts
│        └─ products.service.ts
└─ src/
   ├─ app.module.ts
   └─ main.ts


guardian-frontend/
├─ app/
│  ├─ onboarding/
│  │  └─ page.tsx
│  ├─ products/
│  │  └─ page.tsx
│  ├─ globals.css
│  ├─ layout.tsx
│  ├─ page.tsx
│  └─ icon.png
├─ components/
│  ├─ app-header.tsx
│  ├─ auth-reset.tsx
│  ├─ breadcrumb.tsx
│  └─ login-form.tsx
└─ lib/
   └─ auth.ts
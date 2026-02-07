# Guardian Frontend UI

![Next.js](https://img.shields.io/badge/Next.js-App%20Router-black) ![React](https://img.shields.io/badge/React-19-61dafb) ![Tailwind](https://img.shields.io/badge/TailwindCSS-Utility-38bdf8)

## Descripcion
Interfaz cliente para el flujo de onboarding bancario. Construida con Next.js (App Router), Tailwind CSS y componentes propios. Maneja sesion con JWT en el navegador y protege rutas si no hay token valido.

## Stack
- Next.js (App Router)
- React
- Tailwind CSS
- Lucide React (iconos)

## Requisitos previos
- Backend ejecutandose en `http://localhost:3000`.

## Instalacion
```bash
npm install
```

## Ejecucion
```bash
npm run dev
```
La UI corre en `http://localhost:3001`.

## Funcionalidades
- Login con validacion visual.
- Header global con navegacion y cierre de sesion.
- Proteccion de rutas por JWT expirado (5 min).
- Consumo de API REST con `Bearer Token`.

## Estructura principal
```text
app/
├─ onboarding/
├─ products/
├─ globals.css
├─ layout.tsx
├─ page.tsx
└─ icon.png
components/
├─ app-header.tsx
├─ auth-reset.tsx
├─ breadcrumb.tsx
└─ login-form.tsx
lib/
└─ auth.ts
```

## Autor
German Dario Castro Florez

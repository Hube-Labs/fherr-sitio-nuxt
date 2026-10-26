# Nuxt web site

## Requisitos

- Node.js 20+
- pnpm
- PostgreSQL

## Instalación

1. Clona el repositorio.
2. Instala las dependencias:
   ```bash
   pnpm install
   ```
3. Crea tu archivo `.env` a partir de las variables necesarias para la app y Prisma:
   ```bash
   cp .env.example .env
   ```
   Si no existe un `.env.template`, crea un `.env` con algo como:
   ```bash
   DATABASE_URL="postgresql://usuario:password@localhost:5432/mi_sitio?schema=public"
   ```

## Base de datos

1. Aplica las migraciones:
   ```bash
   pnpm prisma migrate dev
   ```
     ```bash
   npx prisma migrate dev
   ```
2. Genera el cliente Prisma:
   ```bash
   pnpm prisma generate
   ```

## Seed

Para cargar datos iniciales:

```bash
pnpm seed
```

> Si aparece un error como `Cannot read properties of undefined (reading 'deleteMany')`, normalmente significa que el cliente Prisma no está generado o está desactualizado. En ese caso vuelve a ejecutar:
>
> ```bash
> pnpm prisma generate
> pnpm seed
> ```

## Desarrollo

Inicia la aplicación:

```bash
pnpm dev
```

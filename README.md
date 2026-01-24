# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build
```

Locally preview production build:

```bash
# npm
npm run preview

```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.

# ABOUT THIS REPO

Tutorial on learn NuxtJs 3 from youtube
Part 1 : https://www.ssyoutube.com/watch?v=VGD1kKvaL_A
Part 2 : https://www.youtube.com/watch?v=_yS-xwOCbR0&t=12s

# Tech used in this project app

```bash
Nuxt 3 : For Server Side Render Framework
Tailwind : for styling "npx nuxi@latest module add tailwindcss"

Nuxt/image : for image optimization

Nitro : webshocket for your time update

Pinia : for state management "npx nuxi@latest module add pinia"
form_validator : "npm i @vuelidate/core @vuelidate/validators"
Zod : for Schema foundation

Prisma : for CRUD model "npm i @prisma/nuxt"
Jsonwebtoken : for generate web access token "npm i jsonwebtoken"
bcryptor : for password encryptor "npm i bcryptor"

PostgreSQL : for database
excalidraw : for mockup/draft ui
pgAdmin : for design database

... payment
```

# Tech used in this project app

Starting create Project

```bash
npm create nuxt@latest <project-name> -- -t v3
```

====================

install tailwind css for nuxt

```bash
npx nuxi module add tailwindcss
```

====================

Prisma & Postgre

- install prisma by

```bash
npm i @prisma/nuxt

```

- add '@prisma/nuxt' on nuxt.config.ts module

- For creating prisma folder and schema

```bash
npm run dev
```

- database is using local postgree, so make sure the pgadmin is active

- edit .env for database url
  DATABASE_URL="postgresql://root:root@localhost:5432/nuxt3_ecommerce"

- add file utils/script-prisma.ts with the code from here https://www.prisma.io/docs/guides/nuxt

```bash
npm install @prisma/client @prisma/adapter-pg pg
npm install -D prisma @types/pg dotenv tsx
npx prisma generate
```

- or add on package.json "postinstall": "prisma generate",

- for migrate db schema

```bash
npx prisma migrate dev --name init
```

====================

Jsonwebtoken

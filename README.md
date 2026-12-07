This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

### Local MySQL

Start Docker Desktop and copy `.env.example` to `.env` if you do not already have one. Set distinct local passwords and use the same app password in `MYSQL_PASSWORD` and `DATABASE_URL`. URL-encode any reserved characters in the URL password.

```powershell
docker compose up -d --wait mysql
```

The Windows app can reach the `stupidly` database at `127.0.0.1:3306`. Run `docker compose stop mysql` to stop it. The `mysql_data` volume retains the database across container recreation. MySQL uses the environment variables to create accounts when it initializes an empty volume. For an existing volume, change passwords in MySQL before updating `.env`.

### Next.js

After installing dependencies with `npm.cmd ci` and starting MySQL, apply the development migrations and generate Prisma Client:

```powershell
npm.cmd run db:migrate
npm.cmd run db:generate
```

After editing `prisma/schema.prisma`, use `npm.cmd run db:migrate -- --name <description>` to create a migration, then run `npm.cmd run db:generate` to refresh Prisma Client. Prisma uses `SHADOW_DATABASE_URL` for development migrations. Set it to `stupidly_shadow` as shown in `.env.example` and use the app password in both database URLs. If your MySQL volume predates the shadow database setup, initialize it once:

```powershell
Get-Content -Raw prisma/mysql/init-shadow.sql | docker compose exec -T mysql sh -c 'MYSQL_PWD=$MYSQL_ROOT_PASSWORD mysql -uroot'
```

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Social login

Set `AUTH_SECRET` and the Kakao and Naver credentials shown in `.env.example`, then open `/login`. Register the local callback URLs `http://localhost:3000/api/auth/callback/kakao` and `http://localhost:3000/api/auth/callback/naver` in the corresponding provider consoles. Auth.js uses its standard `/api/auth` routes for the OAuth callbacks and sessions.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

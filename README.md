# Better Auth + Neon PostgreSQL Starter

A production-ready authentication and authorization boilerplate for Next.js 16 with Better Auth, Neon PostgreSQL, and shadcn/ui.

## ✨ Features

- 🔐 **Complete Authentication** - Email/password sign-up and login
- 👥 **Role-Based Access Control** - Admin and user roles with permissions
- 🎨 **Beautiful UI** - Modern design with shadcn/ui components
- 🔒 **Secure** - Password hashing, session management, protected routes
- 📱 **Responsive** - Works on all devices
- 🌙 **Dark Mode** - Built-in dark mode support
- ⚡ **Performance** - Optimized for production
- 🎯 **Type-Safe** - Full TypeScript support

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Radix UI Components

```bash
npm install @radix-ui/react-slot @radix-ui/react-label @radix-ui/react-select
```

### 3. Set Up Database

1. Create a free account at [neon.tech](https://neon.tech)
2. Create a new project and database
3. Run the SQL schema from `database/schema.sql` in the Neon SQL Editor

### 4. Configure Environment

Create a `.env.local` file:

```env
DATABASE_URL="your-neon-connection-string"
BETTER_AUTH_SECRET="generate-a-random-secret-here"
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

Generate a secret:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### 5. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Full Documentation

See [SETUP.md](./SETUP.md) for complete setup instructions, deployment guide, and troubleshooting.

## 🧪 Test Credentials

Default admin account (change password after first login):
- Email: `admin@example.com`
- Password: `Admin@123`

## 📁 Key Files

- `database/schema.sql` - PostgreSQL database schema
- `lib/auth.ts` - Better Auth server configuration
- `lib/auth-client.ts` - Better Auth client hooks
- `middleware.ts` - Route protection
- `app/admin/` - Admin dashboard
- `app/auth/` - Authentication pages
- `app/home/` - Protected home page

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Authentication:** Better Auth
- **Database:** Neon PostgreSQL
- **ORM:** Kysely
- **UI:** shadcn/ui + Tailwind CSS v4
- **Language:** TypeScript

## 📚 Learn More

- [Better Auth Docs](https://better-auth.com)
- [Neon PostgreSQL](https://neon.tech/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [shadcn/ui](https://ui.shadcn.com)

## 📄 License

MIT - Feel free to use this template for your projects!

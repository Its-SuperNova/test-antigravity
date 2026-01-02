# Better Auth + Neon PostgreSQL - Complete Setup Guide

## 🚀 Production-Ready Authentication Boilerplate

This is a complete authentication and authorization system built with:
- **Better Auth** - Modern authentication library
- **Neon PostgreSQL** - Serverless PostgreSQL database
- **Next.js 16** - React framework with App Router
- **shadcn/ui** - Beautiful, accessible UI components
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Modern styling

## 📋 Prerequisites

- Node.js 18+ installed
- A Neon PostgreSQL database account (free tier available at [neon.tech](https://neon.tech))
- Basic knowledge of Next.js and React

## 🛠️ Setup Instructions

### Step 1: Install Missing Dependencies

The following Radix UI dependencies are required for shadcn/ui components:

```bash
npm install @radix-ui/react-slot @radix-ui/react-label @radix-ui/react-select @radix-ui/react-dialog @radix-ui/react-dropdown-menu
```

### Step 2: Set Up Neon PostgreSQL Database

1. Go to [neon.tech](https://neon.tech) and create a free account
2. Create a new project
3. Copy your connection string (it looks like: `postgresql://username:password@host/database?sslmode=require`)

### Step 3: Run Database Schema

1. Open your Neon SQL Editor in the dashboard
2. Copy the entire contents of `database/schema.sql`
3. Paste and execute it in the SQL Editor
4. Verify that all tables were created successfully

**Note:** The schema includes a default admin user:
- Email: `admin@example.com`
- Password: `Admin@123` (You should change this after first login)

### Step 4: Configure Environment Variables

1. Create a `.env.local` file in the root directory
2. Copy the contents from `env.example.txt`
3. Fill in your actual values:

```env
# Database Configuration
DATABASE_URL="your-neon-connection-string-here"

# Better Auth Configuration
# Generate a secret: node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
BETTER_AUTH_SECRET="your-generated-secret-here"

# Application URL
BETTER_AUTH_URL="http://localhost:3000"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

**Important:** 
- Replace `DATABASE_URL` with your Neon connection string
- Generate a secure random secret for `BETTER_AUTH_SECRET`
- For production, update the URLs to your actual domain

### Step 5: Start the Development Server

```bash
npm run dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

## 🎯 Features

### Authentication
- ✅ Email/Password sign-up and login
- ✅ Secure session management
- ✅ Password hashing with bcrypt
- ✅ Protected routes with middleware
- ✅ Automatic session refresh

### Authorization
- ✅ Role-based access control (RBAC)
- ✅ Two roles: `user` and `admin`
- ✅ Admin dashboard for user management
- ✅ Server-side role verification
- ✅ Protected API routes

### User Interface
- ✅ Beautiful, modern design with gradients
- ✅ Fully responsive layout
- ✅ Dark mode support
- ✅ Loading states and error handling
- ✅ Accessible components (shadcn/ui)

## 📁 Project Structure

```
test-antigravity/
├── app/
│   ├── admin/                    # Admin dashboard (protected)
│   │   ├── page.tsx             # Server component with auth check
│   │   └── admin-dashboard.tsx  # Client component for UI
│   ├── api/
│   │   ├── admin/
│   │   │   └── update-role/     # API for role management
│   │   │       └── route.ts
│   │   └── auth/
│   │       └── [...all]/        # Better Auth API routes
│   │           └── route.ts
│   ├── auth/
│   │   ├── login/               # Login page
│   │   │   └── page.tsx
│   │   └── signup/              # Sign-up page
│   │       └── page.tsx
│   ├── home/                    # Protected home page
│   │   └── page.tsx
│   ├── globals.css              # Global styles with design tokens
│   ├── layout.tsx               # Root layout
│   └── page.tsx                 # Root redirect
├── components/
│   └── ui/                      # shadcn/ui components
│       ├── button.tsx
│       ├── card.tsx
│       ├── input.tsx
│       ├── label.tsx
│       ├── select.tsx
│       └── table.tsx
├── database/
│   └── schema.sql               # PostgreSQL schema
├── lib/
│   ├── auth.ts                  # Better Auth server config
│   ├── auth-client.ts           # Better Auth client hooks
│   └── utils.ts                 # Utility functions
├── types/
│   └── auth.d.ts                # TypeScript type extensions
├── middleware.ts                # Route protection middleware
└── env.example.txt              # Environment variables template
```

## 🔐 Security Features

1. **Password Security**
   - Minimum 8 characters required
   - Passwords hashed with bcrypt
   - Never stored in plain text

2. **Session Security**
   - HTTP-only cookies
   - 7-day session expiration
   - Automatic session refresh
   - Secure session tokens

3. **Route Protection**
   - Middleware-based authentication
   - Server-side session validation
   - Role-based access control
   - Protected API endpoints

4. **Database Security**
   - Parameterized queries (SQL injection prevention)
   - Connection pooling
   - SSL/TLS encryption (Neon default)

## 🎨 Customization

### Adding New Roles

1. Update the database schema in `database/schema.sql`:
```sql
role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin', 'moderator'))
```

2. Update the API validation in `app/api/admin/update-role/route.ts`:
```typescript
if (!["user", "admin", "moderator"].includes(role)) {
  // error handling
}
```

3. Update the UI in `app/admin/admin-dashboard.tsx` to include the new role option.

### Customizing UI Colors

Edit `app/globals.css` to change the color scheme. The design system uses HSL values for easy customization.

### Adding Email Verification

1. Uncomment email configuration in `.env.local`
2. Update Better Auth config in `lib/auth.ts`:
```typescript
emailAndPassword: {
  enabled: true,
  requireEmailVerification: true, // Change to true
}
```

## 🚀 Deployment

### Environment Variables for Production

Update these in your hosting platform:
- `DATABASE_URL` - Your Neon production connection string
- `BETTER_AUTH_SECRET` - A strong, unique secret
- `BETTER_AUTH_URL` - Your production domain (e.g., https://yourdomain.com)
- `NEXT_PUBLIC_APP_URL` - Your production domain

### Recommended Platforms

- **Vercel** - Optimized for Next.js (recommended)
- **Netlify** - Good Next.js support
- **Railway** - Easy deployment with database
- **AWS Amplify** - Enterprise-grade hosting

### Pre-Deployment Checklist

- [ ] Change default admin password
- [ ] Set strong `BETTER_AUTH_SECRET`
- [ ] Update all environment variables
- [ ] Test authentication flow
- [ ] Test role-based access
- [ ] Enable email verification (optional)
- [ ] Set up monitoring and logging

## 📚 API Routes

### Authentication Endpoints

All handled automatically by Better Auth at `/api/auth/*`:
- `POST /api/auth/sign-up` - Create new account
- `POST /api/auth/sign-in` - Login
- `POST /api/auth/sign-out` - Logout
- `GET /api/auth/session` - Get current session

### Admin Endpoints

- `POST /api/admin/update-role` - Update user role (admin only)

## 🧪 Testing

### Test Accounts

After running the schema, you'll have:
- **Admin Account**
  - Email: `admin@example.com`
  - Password: `Admin@123`

Create additional test users through the sign-up page.

### Testing Workflow

1. Sign up as a new user
2. Login with the admin account
3. Navigate to Admin Dashboard
4. Change the new user's role to admin
5. Logout and login with the new admin account
6. Verify admin access

## 🐛 Troubleshooting

### Common Issues

**Issue:** "Cannot connect to database"
- **Solution:** Verify your `DATABASE_URL` is correct and includes `?sslmode=require`

**Issue:** "Module not found" errors
- **Solution:** Run `npm install` to ensure all dependencies are installed

**Issue:** "Unauthorized" on protected routes
- **Solution:** Clear cookies and login again. Check that session is being set correctly.

**Issue:** TypeScript errors about 'role' property
- **Solution:** The `types/auth.d.ts` file extends Better Auth types. Restart your TypeScript server.

**Issue:** Middleware redirecting incorrectly
- **Solution:** Check the middleware matcher configuration in `middleware.ts`

## 📖 Learn More

- [Better Auth Documentation](https://better-auth.com)
- [Neon PostgreSQL Docs](https://neon.tech/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com)

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the Better Auth documentation
3. Check Neon PostgreSQL connection settings
4. Verify all environment variables are set correctly

## 📄 License

This is a starter template - feel free to use it for your projects!

---

**Built with ❤️ using Better Auth, Neon PostgreSQL, and Next.js**

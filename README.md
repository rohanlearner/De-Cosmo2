# D Cosmo — B2P Professional Cosmetics Platform

A full-stack Next.js application for D Cosmo, a Business-to-Professional (B2P) platform connecting licensed beauty professionals with premium cosmetic products.

## Tech Stack

- **Framework**: Next.js 16 (App Router) + TypeScript
- **Styling**: Tailwind CSS v4
- **Database**: Prisma v5 + SQLite (swap to PostgreSQL for production)
- **Auth**: NextAuth.js v4 (credentials-based with JWT)
- **State**: Zustand (cart store with persistence)
- **Forms**: React Hook Form + Zod validation
- **UI**: Lucide React, React Hot Toast

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
```bash
cp .env.example .env
# Edit .env with your values
```

### 3. Setup database
```bash
npm run db:push    # Push schema to SQLite
npm run db:seed    # Seed with sample data
```

### 4. Start development server
```bash
npm run dev
```

Open http://localhost:3000.

## Demo Credentials

After seeding:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@dcosmo.com | admin123456 |
| Professional | pro@dcosmo.com | pro123456 |

## Features

### Customer (Professional) Features
- Professional registration with license verification
- Browse products by category with search and filters
- Product detail pages with image gallery and reviews
- Persistent shopping cart (Zustand + localStorage)
- Checkout with order placement
- Order history with status tracking

### Admin Features
- Dashboard with revenue, order, and user stats
- Product management (create, list, toggle active/featured)
- Order management with status updates
- User verification (approve/revoke professional licenses)

### Security
- Password hashing with bcrypt (12 rounds)
- JWT session tokens via NextAuth
- Server-side route protection on all admin endpoints
- Input validation with Zod on all API routes
- Role-based access control (ADMIN vs PROFESSIONAL)

## Production Deployment

1. Replace SQLite with PostgreSQL: update DATABASE_URL and provider in prisma/schema.prisma
2. Set a strong NEXTAUTH_SECRET
3. Add Stripe keys for payment processing
4. Deploy to Vercel, Railway, or any Node.js host

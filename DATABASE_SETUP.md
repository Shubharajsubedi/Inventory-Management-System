# Database Setup Instructions

## Prisma Setup Complete ✅

Your Prisma setup is now configured correctly. Here's what was fixed:

### What Was Fixed
1. ✅ Installed Prisma packages (`prisma` and `@prisma/client`)
2. ✅ Removed incorrect `prisma.config.ts` file (not needed for Prisma)
3. ✅ Generated Prisma Client from your schema
4. ✅ Created proper Prisma singleton utility in `lib/prisma.ts`

### Database Configuration

Your database is already configured in `.env`:
```
DATABASE_URL="postgresql://..."
```

### Using Prisma in Your Code

Import the Prisma client from the utility file:

```typescript
import { prisma } from '@/lib/prisma'

// Example: Get all products
const products = await prisma.product.findMany()

// Example: Create a product
const newProduct = await prisma.product.create({
  data: {
    userId: 'user-123',
    name: 'Product Name',
    price: 99.99,
    quantity: 10
  }
})
```

### Available Commands

```bash
# Generate Prisma Client (after schema changes)
npx prisma generate

# Run migrations
npx prisma migrate dev

# Open Prisma Studio (database GUI)
npx prisma studio

# Push schema changes to database (without migrations)
npx prisma db push
```

### Your Schema

Located in `prisma/schema.prisma` with the `Product` model:
- `id`: Unique identifier
- `userId`: Stack Auth user ID
- `name`: Product name
- `sku`: Stock keeping unit (optional, unique)
- `price`: Decimal price
- `quantity`: Stock quantity (default 0)
- `lowStockAt`: Low stock threshold (optional)
- `createdAt`: Creation timestamp
- `updatedAt`: Last update timestamp

### Next Steps

1. Run migrations to sync your database:
   ```bash
   npx prisma migrate dev --name init
   ```

2. Use `prisma` in your app routes to interact with the database

3. Example API route:
   ```typescript
   // app/api/products/route.ts
   import { prisma } from '@/lib/prisma'
   import { NextResponse } from 'next/server'

   export async function GET() {
     const products = await prisma.product.findMany()
     return NextResponse.json(products)
   }
   ```

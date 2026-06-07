# ✅ Strapi CMS Integration - Complete Setup Guide

## 🎯 Project Overview

The Sampada Engineering project has been successfully set up with **Strapi CMS** for content management. This guide covers everything you need to know to run and manage the project.

---

## ⚠️ PRE-REQUISITES

### System Requirements
- **Node.js**: v18.17.0 or higher (Current: v16.19.1) ⚠️ **UPGRADE REQUIRED**
- **npm**: v8.0.0 or higher
- **macOS/Linux** (or WSL on Windows)

### Upgrading Node.js

**Using Homebrew (macOS):**
```bash
brew install node@20
brew link node@20 --force
node --version  # Verify it's v20.x.x
npm --version
```

**Using NVM (Node Version Manager - Recommended):**
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 20
nvm use 20
node --version
```

---

## 🚀 Quick Start (5 Minutes)

### 1. Upgrade Node.js (if needed)
```bash
# Check current version
node --version  # Should be v18+ or v20+

# If v16.x, upgrade using methods above
```

### 2. Install Dependencies
```bash
# Frontend dependencies
npm install

# Backend dependencies
cd backend
npm install
cd ..
```

### 3. Start Both Servers
```bash
# Option A: Using startup script (Recommended)
chmod +x scripts/startup.sh
./scripts/startup.sh

# Option B: Manual - Two terminals
# Terminal 1:
npm run dev

# Terminal 2:
cd backend && npm run develop
```

### 4. Access Applications
- **Frontend**: http://localhost:3000
- **Strapi Admin**: http://localhost:1337/admin

---

## 📁 Project Structure

```
sampada-engineering/
├── app/                       # Next.js 14 App Router
│   ├── page.tsx              # Homepage
│   ├── products/             # Product routes  
│   ├── capabilities/         # Services/capabilities
│   ├── contact/              # Contact page
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles (Tailwind)
│
├── components/
│   ├── sections/             # Page sections
│   ├── strapi/               # Strapi-integrated components
│   │   ├── PortfolioSection.tsx
│   │   └── ProductsSection.tsx
│   └── ui/                   # Reusable UI components
│
├── lib/
│   ├── strapi.ts             # Strapi API client
│   ├── hooks/
│   │   └── useStrapi.ts      # React hooks for data fetching
│   └── utils/                # Utility functions
│
├── backend/                  # Strapi CMS
│   ├── src/
│   │   └── api/              # Content types & routes
│   │       ├── product/      # Product collection
│   │       ├── portfolio/    # Portfolio/case studies
│   │       ├── team/         # Team members
│   │       ├── article/      # Blog articles
│   │       └── global/       # Global settings
│   ├── package.json
│   ├── .env                  # Backend environment
│   └── tsconfig.json
│
├── .env.local                # Frontend environment
├── .stylelintrc.json         # CSS linting config
├── next.config.js            # Next.js config
├── tailwind.config.ts        # Tailwind CSS config
├── tsconfig.json             # TypeScript config
│
└── scripts/
    ├── startup.sh            # Start both servers
    ├── init-strapi-data.sh   # Initialize sample data
    └── STRAPI_SETUP.md       # Full Strapi docs
```

---

## 📚 Strapi Content Collections

### 1. **Products**
Manage your manufacturing products and services.

**Fields:**
- `name` - Product name
- `slug` - URL-friendly identifier
- `description` - Full description
- `shortDescription` - Meta description (max 160 chars)
- `image` - Product image
- `category` - (Precision Parts | Custom Solutions | Industrial Equipment)
- `specifications` - Technical specifications
- `materials` - List of materials used
- `lead_time` - Manufacturing lead time
- `published` - Visibility toggle

---

### 2. **Portfolio**
Showcase completed projects and case studies.

**Fields:**
- `title` - Project name
- `slug` - URL identifier
- `description` - Project overview
- `image` - Featured image
- `gallery` - Project photos (multiple)
- `category` - (Aerospace | Automotive | Industrial)
- `client` - Client name
- `timeline` - Project duration
- `challenge` - Problem/challenge statement
- `solution` - Approach & methodology
- `results` - Outcomes & metrics
- `featured` - Homepage feature toggle

---

### 3. **Team**
Team member profiles.

**Fields:**
- `name` - Full name
- `position` - Job title
- `image` - Profile photo
- `bio` - Biography/description
- `email` - Contact email
- `department` - (Engineering | Production | Quality | Sales | Management)

---

### 4. **Articles**
Blog posts and news content.

**Fields:**
- `title` - Article title
- `description` - Excerpt/summary
- `slug` - URL-friendly identifier
- `cover` - Featured image
- `author` - Author (linked to Authors collection)
- `category` - Category (linked to Categories collection)
- `blocks` - Rich content blocks (text, images, quotes, etc.)

---

## 🎨 Using Strapi Data in Next.js Components

### Example 1: Fetching a Collection

Create a reusable component that displays products from Strapi:

```typescript
// components/strapi/ProductsSection.tsx
'use client';

import { useCollection } from '@/lib/hooks/useStrapi';
import { getStrapiMediaUrl } from '@/lib/strapi';

export default function ProductsSection() {
  const { data: products, loading, error } = useCollection('products', {
    populate: ['image'],
    filters: { published: { $eq: true } },
  });

  if (loading) return <div>Loading products...</div>;
  if (error) return <div>Error loading products</div>;

  return (
    <section className="py-12">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="p-4 border rounded-lg">
            {product.attributes?.image && (
              <img
                src={getStrapiMediaUrl(product.attributes.image.url)}
                alt={product.attributes.name}
                className="w-full h-40 object-cover rounded"
              />
            )}
            <h3 className="font-bold mt-2">{product.attributes?.name}</h3>
            <p>{product.attributes?.shortDescription}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
```

### Example 2: Fetching a Single Item

```typescript
// app/products/[slug]/page.tsx
import { fetchItem } from '@/lib/strapi';

export default async function ProductPage({
  params: { slug },
}: {
  params: { slug: string };
}) {
  const product = await fetchItem('products', slug, {
    populate: ['image'],
  });

  if (!product) return <div>Product not found</div>;

  return (
    <div>
      <h1>{product.attributes.name}</h1>
      <p>{product.attributes.description}</p>
    </div>
  );
}
```

### Example 3: Server-Side Data Fetching

```typescript
// app/page.tsx
import { fetchCollection } from '@/lib/strapi';

export default async function HomePage() {
  const portfolios = await fetchCollection('portfolios', {
    filters: { featured: { $eq: true } },
    populate: ['image'],
  });

  return (
    <section>
      {portfolios.map((p) => (
        <div key={p.id}>{p.attributes.title}</div>
      ))}
    </section>
  );
}
```

---

## 🔧 Configuration Files

### Environment Variables (.env.local)
```env
# Strapi Backend
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_TOKEN=  # Optional: for authenticated requests

# Build Settings
REVALIDATE_TIME=3600       # ISR cache revalidation (seconds)
```

### Backend Environment (backend/.env)
```env
HOST=0.0.0.0
PORT=1337
DATABASE_CLIENT=sqlite
DATABASE_FILENAME=.tmp/data.db
```

---

## 📡 API Endpoints

All endpoints are under `/api/`:

```
GET    /api/products                 # Fetch all products
GET    /api/products?populate=*      # With all relations
GET    /api/portfolios               # Fetch portfolios
GET    /api/portfolios/:id           # Single portfolio
GET    /api/teams                    # All team members
GET    /api/articles                 # All articles
GET    /api/articles/:slug           # Single article by slug
```

Query Parameters:
```
?populate=*           # Include all relations
?populate=image       # Specific relation
?sort=name:asc        # Sort by field
?filters[name][$eq]=value    # Filter by field
?pagination[page]=1&pagination[pageSize]=10
```

---

## npm Scripts

```bash
# Frontend Only
npm run dev                  # Start dev server (port 3000)
npm run build               # Build for production
npm run start               # Start production server
npm run lint                # Run ESLint

# Backend Only
npm run dev:backend         # Start Strapi dev (port 1337)
npm run build:backend       # Build Strapi

# Full Stack
npm run dev:all             # Start both via script
```

---

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Node.js is v18+ or v20+
- [ ] Dependencies installed (`npm install` and `cd backend && npm install`)
- [ ] Frontend starts: `npm run dev` → http://localhost:3000
- [ ] Backend starts: `cd backend && npm run develop` → http://localhost:1337
- [ ] Strapi admin accessible: http://localhost:1337/admin
- [ ] Can view TypeScript files without errors
- [ ] No Tailwind CSS linting errors in globals.css
- [ ] Can fetch products from: http://localhost:1337/api/products

---

## 🐛 Troubleshooting

### Error: "Node.js version >= v18.17.0 is required"
```bash
# Upgrade Node.js using NVM
nvm install 20
nvm use 20
nvm alias default 20
```

### Strapi won't start
```bash
cd backend
rm -rf .cache .strapi dist node_modules
npm install
npm run develop
```

### "Cannot find module" errors
```bash
# Clear caches and reinstall
rm -rf node_modules package-lock.json
npm install

cd backend
rm -rf node_modules package-lock.json
npm install
cd ..
```

### Port already in use
```bash
# Kill process on port 3000
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process on port 1337
lsof -i :1337 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### CORS errors when fetching from frontend
Ensure Strapi is running and NEXT_PUBLIC_STRAPI_URL is correct:
```env
# .env.local
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
```

---

## 📖 Additional Resources

- **Strapi Documentation**: https://docs.strapi.io
- **Next.js Documentation**: https://nextjs.org/docs
- **Tailwind CSS**: https://tailwindcss.com/docs
- **TypeScript**: https://www.typescriptlang.org/docs/

---

## 📝 Summary

✅ **Completed:**
- Fixed TypeScript configuration deprecations
- Fixed Tailwind CSS linting
- Created Strapi content types (Products, Portfolio, Team)
- Set up API integration layer
- Created example components for Strapi data
- Generated startup scripts and documentation
- Configured environment variables

**Next Steps:**
1. Upgrade Node.js to v18+ or v20+
2. Run `npm install`
3. Run `./scripts/startup.sh` or start servers manually
4. Create content in Strapi Admin Dashboard
5. View content on frontend at localhost:3000

---

**Ready to go!** 🚀

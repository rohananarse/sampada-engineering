# 🚀 Strapi CMS Integration Guide for Sampada Engineering

## Quick Start

### 1. **Install Dependencies**
```bash
# Frontend
npm install

# Backend
cd backend
npm install
cd ..
```

### 2. **Start Both Servers**

**Option A: Using the startup script (Recommended)**
```bash
chmod +x scripts/startup.sh
./scripts/startup.sh
```

**Option B: Manual (in separate terminals)**
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
cd backend && npm run dev
```

### 3. **Access the Applications**
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:1337
- **Strapi Admin Dashboard**: http://localhost:1337/admin

---

## Content Management

### Available Content Types

#### 1. **Products**
Manage your product/service catalog.

**Fields:**
- `name` (string)
- `slug` (unique identifier)
- `description` (long text)
- `shortDescription` (max 160 chars)
- `image` (media)
- `category` (Precision Parts, Custom Solutions, Industrial Equipment)
- `specifications` (text)
- `features` (JSON)
- `materials`
- `lead_time`
- `published` (boolean)

#### 2. **Portfolio**
Showcase your completed projects and case studies.

**Fields:**
- `title`
- `slug`
- `description`
- `image` (featured image)
- `gallery` (multiple images)
- `category` (Aerospace, Automotive, Industrial)
- `client` (client name)
- `timeline`
- `challenge` (problem statement)
- `solution` (approach taken)
- `results` (outcomes)
- `featured` (boolean for homepage)

#### 3. **Team**
Manage team member profiles.

**Fields:**
- `name`
- `position` (job title)
- `image` (profile photo)
- `bio`
- `email`
- `department` (Engineering, Production, Quality, Sales, Management)

#### 4. **Articles**
Blog posts and news content.

**Fields:**
- `title`
- `description` (excerpt)
- `slug` (URL-friendly)
- `cover` (featured image)
- `author` (relation to Author collection)
- `category` (relation to Category collection)
- `blocks` (dynamic content blocks)

---

## Frontend Integration

### Using Strapi Data in Components

The integration provides React hooks and utility functions:

#### **useCollection Hook**
Fetch multiple items from a collection:
```typescript
import { useCollection } from '@/lib/hooks/useStrapi';

export default function MyComponent() {
  const { data, loading, error } = useCollection('products', {
    populate: ['image'],
    sort: ['createdAt:desc'],
  });

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error loading data</div>;

  return (
    <>
      {data.map(item => (
        <div key={item.id}>{item.attributes.name}</div>
      ))}
    </>
  );
}
```

#### **useItem Hook**
Fetch a single item:
```typescript
const { data, loading } = useItem('products', productId);
```

#### **Strapi API Client**
Direct API calls:
```typescript
import { fetchFromStrapi, getStrapiMediaUrl } from '@/lib/strapi';

// Fetch data
const response = await fetchFromStrapi('/products?populate=*');

// Get media URL
const imageUrl = getStrapiMediaUrl(mediaPath);
```

---

## Environment Variables

Create `.env.local` with:
```env
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_TOKEN=  # Optional: for authentication
REVALIDATE_TIME=3600       # ISR revalidation time
```

---

## API Endpoints

Default endpoints (no authentication required for public content):

```
GET  /api/products
GET  /api/products/:id
GET  /api/portfolios
GET  /api/portfolios/:id
GET  /api/teams
GET  /api/teams/:id
GET  /api/articles
GET  /api/articles/:slug
```

---

## Common Tasks

### Publishing Content
1. Create content in Strapi admin
2. Click **Save**
3. Click **Publish** button
4. Changes appear on frontend immediately

### Uploading Images
1. Go to Media Library in Strapi
2. Upload an image
3. Link it to your content via the image field
4. Images are automatically optimized

### Setting Up Authentication
1. Go to Settings → Roles & Permissions
2. Configure public vs authenticated access
3. Enable "Find" and "Findone" for public collections

---

## Troubleshooting

### **Strapi won't start**
```bash
# Clear cache and rebuild
cd backend
rm -rf .cache .strapi
npm run build
npm run develop
```

### **Frontend can't connect to Strapi**
- Check NEXT_PUBLIC_STRAPI_URL is correct
- Ensure backend is running on port 1337
- Check browser console for CORS errors

### **Port already in use**
```bash
# Find process using port 3000
lsof -i :3000

# Find process using port 1337
lsof -i :1337

# Kill the process
kill -9 <PID>
```

---

## Project Structure

```
sampada-engineering/
├── /app                    # Next.js app directory
├── /backend               # Strapi CMS
│   └── src/api/           # Content types (products, portfolio, team)
├── /components
│   ├── /sections          # Page sections
│   └── /strapi            # Strapi-integrated components
├── /lib
│   ├── strapi.ts          # Strapi API client
│   └── hooks/
│       └── useStrapi.ts   # React hooks for data fetching
└── /public                # Static assets
```

---

## Next Steps

1. ✅ Start the servers
2. ✅ Create content in Strapi Admin
3. ✅ Test API endpoints
4. ✅ Update frontend components with `useCollection` hook
5. ✅ Deploy when ready

For more information, visit: https://strapi.io

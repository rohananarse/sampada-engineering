# Sampada Engineering CMS Implementation Checklist

## Quick Start: 5-Step Implementation Plan

### ✅ Step 1: Fix Strapi Setup Issues (Today - 1 hour)

**Problem**: API endpoints return 404, no public access

**Solution**:

```bash
# 1. Kill current Strapi process
kill $(lsof -t -i:1337) || true

# 2. Fix database permissions
# In Strapi Admin UI (http://localhost:1337/admin):
#   - Settings > Roles > Public
#   - Enable "Find", "FindOne" for each collection
#   - OR: Check database directly with SQLite

# 3. Create test admin account via admin setup
# Visit: http://localhost:1337/admin/auth/register

# 4. Start Strapi fresh
cd backend && npm run develop

# 5. Verify API access
curl http://localhost:1337/api/portfolios
# Should return { "data": [] } not 404
```

**Expected Output:**
```json
{
  "data": [],
  "meta": { "pagination": { "start": 0, "limit": 25, "total": 0 } }
}
```

---

### ✅ Step 2: Create Content Types in Strapi Admin (2-3 hours)

**Via Strapi UI: Settings > Content-Type Builder**

#### 2.1 Create Components First

**Component: `seo`** (Reusable)
```
- title (String, required)
- description (Text)
- keywords (String)
- ogImage (Media)
- canonicalUrl (String)
- robots (String)
```

**Component: `menuItem`** (Repeatable)
```
- label (String, required)
- url (String, required)
- icon (String)
```

**Component: `productSpec`**
```
- tolerance (String)
- materials (Text)
- lead_time (String)
- custom_specs (JSON)
```

#### 2.2 Create Single Types

**Single Type: `global`**
```
- siteName (String, required)
- siteDescription (Text)
- tagline (String)
- year_established (Number)
- seo (Component: seo)
```

**Single Type: `navigation`**
```
- primaryMenu (JSON or Repeatable: menuItem)
- footerMenu (JSON or Repeatable: menuItem)
```

**Single Type: `footer`**
```
- brandDescription (Text)
- columns (JSON)
- contact (JSON: email, phone, location)
- copyrightText (String)
```

**Single Type: `about`**
```
- title (String)
- tagline (String)
- description (Text)
- longBiography (RichText or Text)
- seo (Component: seo)
```

#### 2.3 Create Collection Types

**Collection: `products`**
```
- name (String, required, unique)
- slug (UID, from name)
- series (String)
- description (Text, required)
- shortDescription (String)
- category (Enumeration: Precision Parts, Busbar Assemblies, Chassis Brackets, Molding Inserts)
- image (Media, required)
- gallery (Media, multiple)
- specifications (Component: productSpec)
- pricing (JSON)
- isPublished (Boolean, default: false)
- seo (Component: seo)
```

**Collection: `portfolios`**
```
- title (String, required)
- slug (UID, from title)
- description (Text, required)
- category (Enumeration: Aerospace, Automotive, Industrial)
- client (String)
- timeline (String)
- image (Media, required)
- gallery (Media, multiple)
- featured (Boolean, default: false)
- challenge (Text)
- solution (Text)
- results (Text)
- metrics (JSON)
- seo (Component: seo)
```

**Collection: `machinery`**
```
- name (String, required)
- slug (UID, from name)
- label (String)
- description (Text, required)
- order (Number, default: 0)
- image (Media)
- specifications (JSON)
- features (JSON)
- precision (String)
- cycleTime (String)
```

**Collection: `team-members`**
```
- name (String, required)
- title (String)
- bio (Text)
- email (Email)
- image (Media)
- specialization (JSON)
- isPublished (Boolean, default: false)
```

**Collection: `testimonials`**
```
- author (String, required)
- company (String)
- role (String)
- quote (Text, required)
- rating (Number, min: 1, max: 5)
- image (Media)
- isPublished (Boolean, default: false)
```

**Collection: `pages`**
```
- slug (String, required, unique)
- title (String, required)
- isPublished (Boolean, default: false)
- sections (DynamicZone with all section components listed below)
- seo (Component: seo)
- metadata (JSON: layout, customCss)
```

**Collection: `contact-submissions`**
```
- fullName (String, required)
- email (Email, required)
- projectRequirements (Text)
- submittedAt (DateTime)
- status (Enumeration: new, viewed, responded)
- notes (Text)
```

---

### ✅ Step 3: Create Dynamic Zone Components (1 hour)

In Strapi Content-Type Builder, for the `sections` DynamicZone on `pages`:

**Component: `sections.hero`**
```
- title (String, required)
- description (Text)
- tagline (String)
- image (Media)
- ctaButton (JSON: label, link, variant)
- backgroundColor (String)
```

**Component: `sections.gallery`**
```
- title (String)
- images (Media, multiple, required)
- layout (Enumeration: grid, carousel, masonry)
```

**Component: `sections.timeline`**
```
- title (String, required)
- items (JSON: icon, title, description, order)
```

**Component: `sections.feature-grid`**
```
- title (String)
- columns (Number: 2, 3, 4)
- features (JSON: title, description, icon, image)
```

**Component: `sections.testimonial`**
```
- testimonials (JSON: author, company, quote, image)
```

**Component: `sections.form`**
```
- title (String)
- type (Enumeration: contact, inquiry, newsletter)
- fields (JSON)
- successMessage (String)
```

**Component: `sections.stats`**
```
- stats (JSON: label, value)
```

**Component: `sections.rich-text`**
```
- content (RichText or Text)
```

**Component: `sections.cta`**
```
- title (String, required)
- description (String)
- buttons (JSON: label, link, variant)
```

---

### ✅ Step 4: Seed Initial Data (1-2 hours)

**Option A: Manual Entry via Strapi Admin**
1. Login to http://localhost:1337/admin
2. Content Manager > Each Collection
3. Create and Publish entries

**Option B: Script-based seeding** (Create `scripts/seed-cms.js`)
```javascript
const fetch = require('node-fetch');

const STRAPI_URL = 'http://localhost:1337';
const token = process.env.STRAPI_TOKEN || '';

async function seed() {
  // 1. Create Products
  const products = [
    {
      name: "CNC Precision Parts",
      slug: "cnc-precision-parts",
      series: "SERIES-95",
      description: "High-precision CNC-machined components for aerospace and automotive industries",
      shortDescription: "Precision CNC-machined components",
      category: "Precision Parts",
      isPublished: true,
      // ... rest of data
    }
  ];

  for (const product of products) {
    await fetch(`${STRAPI_URL}/api/products`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ data: product })
    });
  }

  console.log('✅ Seeding complete!');
}

seed().catch(console.error);
```

**Run:**
```bash
npm run seed  # or: node scripts/seed-cms.js
```

---

### ✅ Step 5: Update Next.js to Use CMS (2-3 hours)

#### 5.1 Update Environment Variables
```bash
# .env.local
NEXT_PUBLIC_STRAPI_URL=http://localhost:1337
NEXT_PUBLIC_STRAPI_TOKEN=your_api_token_here  # Optional
REVALIDATE_TIME=3600
```

#### 5.2 Update Components to Use CMS Client

**Before (Static Data):**
```typescript
// app/page.tsx
const navItems = [
  { href: '/', label: 'Home' },
  // ...
];
```

**After (CMS-driven):**
```typescript
// app/page.tsx
import { strapiClient } from '@/lib/api/strapiClient';
import { ComponentRenderer } from '@/components/sections/ComponentRenderer';

export default async function Home() {
  const page = await strapiClient.getPageBySlug('home');
  
  return (
    <>
      {page?.sections.map((section, idx) => (
        <ComponentRenderer key={idx} section={section} index={idx} />
      ))}
    </>
  );
}
```

#### 5.3 Update Layout to Use CMS

```typescript
// app/layout.tsx
import { strapiClient } from '@/lib/api/strapiClient';

export async function generateMetadata() {
  const global = await strapiClient.getGlobal();
  return {
    title: global?.seo?.title,
    description: global?.seo?.description,
  };
}

export default async function RootLayout({ children }) {
  const navigation = await strapiClient.getNavigation();
  const footer = await strapiClient.getFooter();
  
  return (
    <html>
      <body>
        <Navbar items={navigation?.primaryMenu} />
        <main>{children}</main>
        <Footer data={footer} />
      </body>
    </html>
  );
}
```

---

## File Changes Summary

### New Files Created
- ✅ `lib/types/cms.ts` - TypeScript types
- ✅ `lib/api/strapiClient.ts` - Strapi API client
- ✅ `components/sections/ComponentRenderer.tsx` - Dynamic renderer
- ✅ `CMS_ARCHITECTURE.md` - Comprehensive guide

### Modified Files (Next Phase)
- [ ] `app/page.tsx` - Use `getPageBySlug('home')`
- [ ] `app/layout.tsx` - Use CMS navigation/footer
- [ ] `app/products/page.tsx` - Use `strapiClient.getProducts()`
- [ ] `app/products/[slug]/page.tsx` - Use `strapiClient.getProductBySlug(slug)`
- [ ] `components/layout/Navbar.tsx` - Accept CMS data
- [ ] `components/layout/Footer.tsx` - Accept CMS data

---

## Testing Checklist

- [ ] Strapi API responds to `GET /api/portfolios`
- [ ] Strapi Admin accessible at `http://localhost:1337/admin`
- [ ] All content types visible in Content Manager
- [ ] Can create and publish a test product
- [ ] `strapiClient.getProducts()` returns test data
- [ ] ComponentRenderer can render all section types
- [ ] Homepage loads without errors
- [ ] Images load correctly from Strapi
- [ ] SEO metadata appears in page head
- [ ] Form submissions are stored in Strapi

---

## Troubleshooting

### "API returns 404 for collections"
**Solution**: Check Strapi Settings > Roles > Public > Grant "Find" permission

### "Image URLs are broken"
**Solution**: Check `NEXT_PUBLIC_STRAPI_URL` in `.env.local` and verify Strapi uploads folder

### "TypeScript errors in strapiClient"
**Solution**: Ensure `lib/types/cms.ts` exists and is imported correctly

### "Next.js build fails"
**Solution**: Run `npm run build` and check console for specific errors; likely missing CMS data

---

## Performance Best Practices

1. **Enable Next.js Image Optimization**
   ```typescript
   // next.config.js
   module.exports = {
     images: {
       remotePatterns: [
         { hostname: 'localhost:1337' },
         { hostname: 'your-strapi-domain.com' }
       ]
     }
   };
   ```

2. **Set ISR Revalidation Times**
   ```typescript
   // High traffic: 1 hour (3600s)
   // Low traffic: 24 hours (86400s)
   export const revalidate = 3600;
   ```

3. **Use Strapi Caching**
   ```typescript
   const response = await fetch(url, {
     next: { revalidate: 3600 } // ISR
   });
   ```

---

## Next Steps After Implementation

1. Create schema for blog/articles/resources
2. Add webhook for on-demand revalidation
3. Implement search functionality
4. Add multi-language support (i18n)
5. Create admin dashboard for performance metrics
6. Setup CI/CD for automated deployments

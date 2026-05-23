# SANITY CMS SETUP GUIDE

This project is now integrated with **Sanity.io** - a modern headless CMS with a free tier and cloud hosting.

## 🚀 Quick Start

### Step 1: Create Sanity Account & Project

1. Go to [sanity.io/manage](https://sanity.io/manage)
2. Sign up or login with your GitHub account (recommended)
3. Create a new project:
   - **Project name:** Sampada Engineering
   - **Dataset name:** `production`
   - **Plan:** Free tier (sufficient for this project)
4. Copy your **Project ID** (you'll need this)

### Step 2: Get Your Credentials

After creating the Sanity project:

1. Go to **API Settings** in your Sanity dashboard
2. Copy your **Project ID**
3. Copy your **Dataset name** (should be `production`)

### Step 3: Configure Environment Variables

Create a `.env.local` file in the root directory:

```bash
# Sanity CMS Configuration
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_SANITY_DATASET=production
```

Replace `your_project_id_here` with your actual Sanity project ID.

### Step 4: Install & Run Sanity Studio

The Sanity Studio is a visual editor where you manage all content.

```bash
# Install CLI
npm install -g @sanity/cli

# OR just run in project
npx sanity init

# Start Sanity Studio locally
npm run sanity:dev
```

Studio will open at: **http://localhost:3333**

### Step 5: Deploy Sanity Studio

Deploy the studio for easy access from anywhere:

```bash
# First time deployment
npx sanity deploy

# Or use Vercel (automatically deploys with Next.js)
# Just push to GitHub and Vercel will handle it
```

---

## 📦 Project Structure

```
sanity/
├── sanity.config.ts          # Sanity configuration
└── schemas/                  # Content type definitions
    ├── hero.ts              # Hero section content
    ├── product.ts           # Product catalog
    ├── capability.ts        # Machinery & capabilities
    ├── contact.ts           # Contact information
    ├── stat.ts              # Company statistics
    └── index.ts             # Schema index

lib/
├── sanity.client.ts         # Sanity client setup
└── sanity.queries.ts        # API query functions

.env.local                    # Environment variables (gitignored)
```

---

## 📊 Content Types

### 1. Hero (Homepage Hero Section)

```
- Title (string)                    e.g., "Precision Engineering"
- Subtitle (text)                   e.g., "Since 1995"
- Description (text)                Full hero description
- Primary CTA (string)              e.g., "Get Quote"
- Secondary CTA (string)            e.g., "Explore"
- Background Image (image)          Hero section image
- Established (string)              e.g., "1995"
```

### 2. Products

```
- Title (string)                    e.g., "Blanking Tool Sets"
- Series (string)                   e.g., "PRECISION SERIES"
- Description (text)                Product overview
- Image (image)                     Product photo
- Specifications (array)
  - Label: "Tolerance"
  - Value: "±0.02mm"
- Icon (string)                     e.g., "build", "bolt"
- Category (select)                 precision|electrical|structural|components
```

### 3. Capabilities / Machinery

```
- Title (string)                    e.g., "Blanking Unit"
- Description (text)                Equipment description
- Image (image)                     Equipment photo
- Specifications (array)            Key specs
- Features (array)
  - Name: "Feature Name"
  - Description: "Feature details"
- Category (select)                 machinery|toolroom
```

### 4. Contact Information

```
- Phone (string)                    +91 XXXXX XXXXX
- Email (string)                    contact@example.com
- Address (text)                    Full address
- WhatsApp Number (string)          Business WhatsApp
- Operational Hours (array)
  - Day: "Mon — Fri"
  - Hours: "08:00 - 20:00 IST"
- Map Image (image)                 Location map/image
```

### 5. Company Stats

```
- Label (string)                    e.g., "Years"
- Value (string)                    e.g., "30+"
- Order (number)                    Display order (1, 2, 3)
```

---

## 🔄 How Data Flows

```
Sanity Studio (Dashboard)
    ↓
    Edit Content
    ↓
Sanity Cloud API
    ↓
Next.js Pages (Fetch data on server)
    ↓
Components (Render dynamic content)
    ↓
Website Users (See updated content)
```

---

## 💻 Using Sanity Data in Next.js

### Example: Fetch Product Data

```tsx
import {getProducts} from '@/lib/sanity.queries'

export default async function ProductsPage() {
  const products = await getProducts()
  
  return (
    <div>
      {products.map(product => (
        <div key={product._id}>
          <h3>{product.title}</h3>
          <p>{product.description}</p>
        </div>
      ))}
    </div>
  )
}
```

### Example: Render Images

```tsx
import {urlFor} from '@/lib/sanity.queries'

export default function ProductCard({product}) {
  return (
    <img
      src={urlFor(product.image).url()}
      alt={product.title}
    />
  )
}
```

---

## 🎨 Managing Content

### After First Setup

1. **Go to Studio:** `http://localhost:3333` (local) or your deployed URL
2. **Create Content:**
   - Hero section with title, description, image
   - Add products (4-5 items)
   - Add capabilities/machinery entries
   - Add contact information
   - Add stats (30+, ISO, 450+)

3. **Publish Content:**
   - Click "Publish" for each item
   - Changes are immediately live on the website

4. **Edit Anytime:**
   - Studio is always available
   - No need to redeploy for content changes
   - Images are hosted by Sanity (CDN-optimized)

---

## 🔐 Access Control

### Public Read (Free)
- Website reads content via public API (no auth needed)
- Great for static content sites

### Authenticated Edit
- Only logged-in users can edit (through Studio)
- Free tier allows unlimited editors with same account
- For team collaboration, use Sanity's roles feature

---

## 📱 Mobile Content Management

Sanity Studio works great on mobile:
- Go to studio URL on your phone
- Edit content on the go
- Changes sync in real-time

---

## 🆘 Troubleshooting

### "Cannot reach Sanity API"

Make sure `.env.local` has correct credentials:
```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_actual_id
NEXT_PUBLIC_SANITY_DATASET=production
```

### "Images Not Loading"

- Check Sanity dashboard → API Settings
- Ensure CORS is configured (should be default)
- Try deploying Sanity Studio first

### "Content Not Appearing on Website"

1. Check Sanity Studio - is content published?
2. Clear Next.js cache: `npm run dev` will auto-refresh
3. Check browser console for API errors
4. Verify environment variables are set

---

## 📚 File Descriptions

| File | Purpose |
|------|---------|
| `sanity.config.ts` | Main Sanity configuration & studio setup |
| `schemas/*.ts` | Define content structure |
| `sanity.client.ts` | Connects to Sanity API |
| `sanity.queries.ts` | Query functions for fetching data |

---

## 🚀 Next Steps

### Phase 1: Setup (5 minutes)
- [ ] Create Sanity account
- [ ] Create Sanity project
- [ ] Set env variables
- [ ] Run Sanity Studio locally

### Phase 2: Content Modeling (Already Done ✓)
- [x] Hero schema created
- [x] Product schema created
- [x] Capability schema created
- [x] Contact schema created
- [x] Stats schema created

### Phase 3: Add Content (10 minutes)
- [ ] Create hero section content
- [ ] Add 3-4 products
- [ ] Add 2 machinery entries
- [ ] Add contact info
- [ ] Add company stats

### Phase 4: Connect Pages (Already Set Up ✓)
- [x] sanity.client.ts ready
- [x] sanity.queries.ts ready
- [x] Components ready for data injection

### Phase 5: Deploy
- [ ] Push to GitHub
- [ ] Deploy to Vercel
- [ ] Sanity Studio auto-deployed
- [ ] Website reads from CMS

---

## 💰 Costs

**Free Tier Includes:**
- ✅ 10 GB bandwidth/month
- ✅ 1,000,000 API calls/month
- ✅ Unlimited documents
- ✅ 5 team members on free plan
- ✅ Studio hosting
- ✅ Image optimization & CDN

**Paid Plans:**
- Available when you exceed free limits
- Pay-as-you-go pricing
- Can be months before upgrade needed

---

## 📖 Resources

- [Sanity Documentation](https://www.sanity.io/docs)
- [Sanity + Next.js Guide](https://www.sanity.io/docs/next-js)
- [Sanity Studio API](https://www.sanity.io/docs/studio)
- [GROQ Query Language](https://www.sanity.io/docs/groq)

---

## 🎯 Summary

You now have:
- ✅ Headless CMS set up (Sanity)
- ✅ Free hosting tier
- ✅ Visual content editor
- ✅ API integration ready
- ✅ Schema models for all content
- ✅ Fetch functions configured
- ✅ Ready to connect pages

**Next:** Run `npm run sanity:dev` and start adding content! 🎉

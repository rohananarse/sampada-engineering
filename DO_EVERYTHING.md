# ✅ DO EVERYTHING - Complete Setup Instructions

## 🎯 What This Does

This setup will get your **Sampada Engineering** project running with **Strapi CMS** fully integrated and working.

---

## ⚡ Quick Start (3 Steps)

### Step 1️⃣: Upgrade Node.js (If Needed)

Check your current version:
```bash
node --version
```

**If you see v16 or v17:**
```bash
# Run the automatic installer
chmod +x scripts/install-node.sh
./scripts/install-node.sh

# Restart your terminal after it completes
```

**If you already have v18+:** Skip this step ✓

### Step 2️⃣: Run the Complete Setup

This will install dependencies and start everything:
```bash
chmod +x scripts/do-everything.sh
./scripts/do-everything.sh
```

That's it! The script will:
- ✅ Verify Node.js version
- ✅ Clean old installations
- ✅ Install all dependencies 
- ✅ Start Strapi backend
- ✅ Start Next.js frontend
- ✅ Show you the URLs

### Step 3️⃣: Create Your First Content

1. Open http://localhost:1337/admin
2. Create an admin account
3. Go to **Content Manager**
4. Click **Products** or **Portfolio**
5. Create an entry with:
   - Name/Title
   - Description
   - Image
   - Other fields
6. Click **Save** → **Publish**
7. It appears on http://localhost:3000! 🎉

---

## 📍 Access Points

Once running, you'll have:

| Name | URL | Purpose |
|------|-----|---------|
| Frontend | http://localhost:3000 | Your website |
| Strapi API | http://localhost:1337/api | JSON API |
| Strapi Admin | http://localhost:1337/admin | Content manager |

---

## 🔧 Manual Setup (If Automated Fails)

### Install Node.js 20 Manually

**macOS with Homebrew:**
```bash
brew install node@20
brew link node@20 --force
node --version  # Should show v20.x.x
```

**Windows/Linux with NVM:**
```bash
nvm install 20
nvm use 20
nvm alias default 20
```

### Install Dependencies

```bash
# Frontend
npm install

# Backend
cd backend
npm install
cd ..
```

### Start Servers

**Option A: Both at once**
```bash
./scripts/do-everything.sh
```

**Option B: Separate terminals**
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
cd backend && npm run develop
```

---

## 🐛 Troubleshooting

### "Node.js version error"
→ [Follow Step 1 above](#step-1-upgrade-nodejs-if-needed)

### Port already in use
```bash
# Kill process on port 3000
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill process on port 1337
lsof -i :1337 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### Strapi won't start
```bash
cd backend
rm -rf .cache .strapi .tmp dist
npm run develop
```

### "Cannot find module" errors
```bash
# Clear and reinstall
rm -rf node_modules package-lock.json
rm -rf backend/node_modules backend/package-lock.json
npm install
cd backend && npm install && cd ..
```

---

## 🗂️ What's Included

Your project now has:

✅ **Frontend** - Next.js 14 with TypeScript  
✅ **CMS Backend** - Strapi with SQLite database  
✅ **Content Types** - Products, Portfolio, Team, Articles  
✅ **API Integration** - Ready-to-use hooks and functions  
✅ **Example Components** - ProductsSection, PortfolioSection  
✅ **Automatic Scripts** - Setup, startup, reset tools  

---

## 🚀 Using Strapi Data in Your Components

Once content is created, use it like this:

```typescript
// Server-side (best for SEO)
import { fetchCollection } from '@/lib/strapi';

export default async function ProductsPage() {
  const products = await fetchCollection('products', {
    populate: ['image'],
  });

  return (
    <div>
      {products.map(p => <div key={p.id}>{p.attributes.name}</div>)}
    </div>
  );
}
```

Or client-side:

```typescript
// Client-side  
'use client';

import { useCollection } from '@/lib/hooks/useStrapi';

export default function ProductsList() {
  const { data, loading } = useCollection('products');
  
  if (loading) return <div>Loading...</div>;
  return <div>{data.map(p => <div key={p.id}>{p.attributes.name}</div>)}</div>;
}
```

---

## 📚 Full Documentation

- **STRAPI_SETUP.md** - Complete Strapi guide
- **INTEGRATION_COMPLETE.md** - Detailed integration info
- **README_INTEGRATION.md** - Integration reference
- **GETTING_STARTED.md** - Quick start summary

---

## ✨ What You Can Do Now

✅ Create unlimited products
✅ Create portfolio/case studies
✅ Manage team members
✅ Write blog articles
✅ Upload images
✅ Save as draft or publish
✅ Fetch content in Next.js
✅ Display anywhere on your site
✅ Deploy to production

---

## 🎯 Next Steps

1. Run `./scripts/do-everything.sh`
2. Create content in Strapi admin
3. Use data in your components
4. Deploy when ready!

---

## 💡 Pro Tips

💡 **Tip 1:** Always click **Publish** to make content visible  
💡 **Tip 2:** Use `populate=*` to fetch all relations/media  
💡 **Tip 3:** Use `filters` in API calls to search content  
💡 **Tip 4:** Images auto-optimize when you upload  

---

## 🎉 Ready to Go!

All systems are configured and ready. Just run the setup script and you're done!

```bash
./scripts/do-everything.sh
```

Happy building! 🚀

# Sampada Engineering: Comprehensive Strapi CMS Architecture

## Project Overview
Transform the Sampada Engineering Next.js site into a fully dynamic, CMS-driven solution where **every page, section, component, menu, footer, SEO field, and reusable element** is managed through Strapi.

---

## Part 1: Folder Structure Analysis

### Current Next.js Architecture
```
app/
├── page.tsx                    # Homepage (6 sections: Hero, Portfolio, Counter, Features, Timeline, Contact)
├── layout.tsx                  # Global layout (Navbar, Footer, Metadata)
├── capabilities/page.tsx       # 2 machinery showcases + 4 tool room card types
├── products/page.tsx           # Product catalog (static 4-item grid with specs)
├── contact/page.tsx            # Contact form + info cards
└── products/[id]/page.tsx      # Product detail page

components/
├── layout/
│   ├── Navbar.tsx             # Navigation menu (4 items)
│   └── Footer.tsx             # Footer (4 columns, contact info, links)
├── sections/
│   ├── HeroSection.tsx        # Main hero with title/description
│   ├── PortfolioGrid.tsx      # 2 primary + secondary + grid layout
│   ├── FeaturesSection.tsx    # 3-card grid (from products)
│   ├── ProcessTimeline.tsx    # 3-step timeline with icons
│   ├── HomeContact.tsx        # Contact form section
│   ├── LegacyCounter.tsx      # 3 stat cards
│   └── CTASection.tsx         # Call-to-action
└── ui/
    ├── Card.tsx
    ├── Button.tsx
    ├── Badge.tsx
    ├── Input.tsx
    └── SectionHeader.tsx
```

---

## Part 2: Content Type Architecture

### **1. Single Types (Global Configuration)**

#### `global`
**Purpose**: Site-wide configuration accessible from all pages
```json
{
  "siteName": "Sampada Engineering",
  "siteDescription": "Precision engineering solutions...",
  "tagline": "Precision Defined",
  "year_established": 1995,
  "seo": {
    "title": "Sampada Engineering | Precision Defined",
    "description": "...",
    "keywords": ["engineering", "precision", "machining"],
    "ogImage": { "url": "..." },
    "canonicalUrl": "https://sampada.com"
  }
}
```

#### `navigation`
**Purpose**: Manage all navigation menus
```json
{
  "primaryMenu": [
    { "label": "Home", "url": "/" },
    { "label": "Capabilities", "url": "/capabilities" },
    { "label": "Products", "url": "/products" },
    { "label": "Contact", "url": "/contact" }
  ],
  "footerMenu": [
    { "label": "Privacy", "url": "/" },
    { "label": "Terms", "url": "/" }
  ]
}
```

#### `footer`
**Purpose**: Footer content & links
```json
{
  "brandDescription": "Advanced engineering solutions...",
  "columns": [
    {
      "title": "Products",
      "links": [ { "label": "CNC Turning...", "url": "/" } ]
    },
    { "title": "Company", "links": [...] },
    { "title": "Contact", "links": [...] }
  ],
  "contact": {
    "email": "info@sampada.com",
    "phone": "+1 (555) 123-4567",
    "location": "Mumbai, India"
  },
  "copyrightText": "All rights reserved"
}
```

#### `about`
**Purpose**: Company information & hero content
```json
{
  "title": "Precision Engineering Since 1995",
  "tagline": "ESTABLISHED 1995",
  "description": "Delivering high-stakes mechanical solutions...",
  "longBiography": "...",
  "seo": { "title": "...", "description": "...", "keywords": [...] }
}
```

#### `contact-settings`
**Purpose**: Contact form defaults & info
```json
{
  "contactEmail": "sampada_engg@rediffmail.com",
  "whatsappNumber": "+91 98200 00000",
  "operatingHours": {
    "monday_friday": "08:00 - 20:00 IST",
    "saturday": "09:00 - 16:00 IST"
  },
  "formFields": [
    { "name": "fullName", "type": "text", "required": true, "placeholder": "FULL NAME" },
    { "name": "email", "type": "email", "required": true, "placeholder": "TECHNICAL EMAIL" },
    { "name": "projectRequirements", "type": "textarea", "required": false, "placeholder": "PROJECT REQUIREMENTS" }
  ]
}
```

---

### **2. Collection Types**

#### `pages`
**Purpose**: Dynamic page content (Homepage, Capabilities, Contact, etc.)
```json
{
  "slug": "home",                    // unique: home, capabilities, products, contact
  "title": "Sampada Engineering",
  "isPublished": true,
  "sections": "DynamicZone - mix of Hero, Gallery, Timeline, ContactForm, etc.",
  "seo": {
    "title": "SAMPADA ENGINEERING WORKS | Precision Defined",
    "description": "...",
    "keywords": ["engineering", "precision"],
    "ogImage": { "url": "..." }
  },
  "metadata": {
    "layout": "default",              // default, darkBg, lightBg
    "customCss": ""
  }
}
```

#### `sections`
**Purpose**: Reusable page sections with dynamic zone capability
```json
{
  "name": "Hero Section - Aerospace",
  "type": "hero",                     // hero, gallery, testimonial, cta, features, timeline, form
  "slug": "hero-aerospace",
  "component": {
    "title": "Precision Engineering Since 1995",
    "description": "...",
    "tagline": "ESTABLISHED 1995",
    "ctaButton": { "label": "EXPLORE MORE", "link": "/products" },
    "backgroundImage": { "url": "..." },
    "backgroundColor": "#1a1a1a"
  }
}
```

#### `products`
**Purpose**: All product catalog items with full specs
```json
{
  "name": "CNC Precision Parts",
  "slug": "cnc-precision-parts",
  "series": "SERIES-95",
  "description": "High-precision CNC-machined components...",
  "shortDescription": "Precision CNC-machined components",
  "category": "Precision Parts",           // Enum: Precision Parts, Busbar Assemblies, etc.
  "image": { "url": "..." },
  "gallery": [ { "url": "..." } ],
  "specifications": {
    "tolerance": "±0.01mm",
    "materials": "Aluminum 6061, Stainless Steel 316, Titanium Grade 5",
    "lead_time": "2-4 weeks",
    "custom_specs": [
      { "label": "CAPACITY", "value": "500 TONS" }
    ]
  },
  "pricing": {
    "basePrice": 5000,
    "currency": "USD",
    "discount": 0,
    "unit": "per set"
  },
  "isPublished": true,
  "seo": { "title": "...", "description": "..." }
}
```

#### `portfolios` (Case Studies)
**Purpose**: Project case studies & success stories
```json
{
  "title": "Aerospace Component Manufacturing",
  "slug": "aerospace-component",
  "description": "Delivered 5000+ precision components...",
  "category": "Aerospace",              // Enum: Aerospace, Automotive, Industrial
  "client": "Premium Aerospace Corp",
  "timeline": "2023-2024",
  "image": { "url": "..." },
  "gallery": [ { "url": "..." } ],
  "featured": true,
  "challenge": "Required ultra-tight tolerances...",
  "solution": "Implemented advanced CNC programming...",
  "results": "Achieved 99.8% acceptance rate...",
  "metrics": [
    { "label": "COMPONENTS DELIVERED", "value": "5000+" },
    { "label": "ACCEPTANCE RATE", "value": "99.8%" }
  ],
  "seo": { "title": "...", "description": "..." }
}
```

#### `machinery`
**Purpose**: Capabilities/Equipment showcase
```json
{
  "name": "High-Speed Blanking Unit",
  "slug": "blanking-unit",
  "label": "01 — BLANKING SYSTEMS",
  "description": "Our primary blanking lines deliver...",
  "order": "first",                   // Display order
  "image": { "url": "..." },
  "specifications": [
    { "label": "CAPACITY", "value": "500 TONS" },
    { "label": "MAX WIDTH", "value": "1250 MM" }
  ],
  "features": [ "6-Axis CNC Automated Positioning" ],
  "precision": "±0.02 MM",
  "cycleTime": "1.2 SEC"
}
```

#### `team-members`
**Purpose**: Team profiles (for future About page expansion)
```json
{
  "name": "John Doe",
  "title": "Chief Engineering Officer",
  "bio": "20+ years in precision manufacturing...",
  "email": "john@sampada.com",
  "image": { "url": "..." },
  "specialization": ["CNC Machining", "Aerospace"],
  "isPublished": true
}
```

#### `testimonials`
**Purpose**: Customer quotes & reviews
```json
{
  "author": "Jane Smith",
  "company": "Aerospace Innovations Inc",
  "role": "Manufacturing Director",
  "quote": "Sampada's precision is unmatched...",
  "rating": 5,
  "image": { "url": "..." },
  "isPublished": true
}
```

#### `resources` / `blog-posts` (Optional)
**Purpose**: Technical articles, case studies, industry insights
```json
{
  "title": "Precision Tolerances in Aerospace Manufacturing",
  "slug": "precision-tolerances",
  "author": "Team",
  "content": "...",
  "category": "Technical Guide",
  "image": { "url": "..." },
  "publishedAt": "2026-06-06",
  "seo": { "title": "...", "description": "..." }
}
```

#### `inquiries` / `contact-submissions`
**Purpose**: Store contact form submissions
```json
{
  "fullName": "John Client",
  "email": "john@client.com",
  "projectRequirements": "Need 5000 precision parts...",
  "submittedAt": "2026-06-06T10:30:00Z",
  "status": "new",                    // new, viewed, responded
  "notes": "Follow up needed"
}
```

---

## Part 3: Dynamic Zones & Component Mappings

### **Dynamic Zone: `PageSections`**
Allows any page to contain any combination of sections:

```typescript
export type PageSectionType = 
  | HeroSectionBlock
  | GallerySectionBlock
  | TimelineSectionBlock
  | FeatureGridBlock
  | TestimonialBlock
  | FormBlock
  | StatCounterBlock
  | RichTextBlock
  | CTABlock;

interface HeroSectionBlock {
  __component: "sections.hero";
  title: string;
  description: string;
  tagline?: string;
  image?: StrapiMedia;
  ctaButton?: { label: string; link: string };
  backgroundColor?: string;
}

interface GallerySectionBlock {
  __component: "sections.gallery";
  title?: string;
  images: StrapiMedia[];
  layout?: "grid" | "carousel" | "masonry";
}

interface TimelineSectionBlock {
  __component: "sections.timeline";
  title: string;
  items: {
    icon?: string;
    title: string;
    description: string;
    order: number;
  }[];
}

interface FeatureGridBlock {
  __component: "sections.feature-grid";
  title?: string;
  columns?: 2 | 3 | 4;
  features: {
    title: string;
    description: string;
    icon?: string;
    image?: StrapiMedia;
  }[];
}

interface TestimonialBlock {
  __component: "sections.testimonial";
  testimonials: Array<{
    author: string;
    company: string;
    quote: string;
    image?: StrapiMedia;
  }>;
}

interface FormBlock {
  __component: "sections.form";
  title?: string;
  type: "contact" | "inquiry" | "newsletter";
  fields: any[];
  successMessage?: string;
}

interface StatCounterBlock {
  __component: "sections.stats";
  stats: {
    label: string;
    value: string;
  }[];
}

interface RichTextBlock {
  __component: "sections.rich-text";
  content: string;  // Markdown or HTML
}

interface CTABlock {
  __component: "sections.cta";
  title: string;
  description?: string;
  buttons: { label: string; link: string; variant?: "primary" | "secondary" }[];
}
```

---

## Part 4: TypeScript Types & Interfaces

### Base Strapi Types
```typescript
// lib/types/strapi.ts

export interface StrapiAttribute<T> {
  data: T;
}

export interface StrapiMedia {
  id: number;
  url: string;
  name: string;
  alternativeText?: string;
  caption?: string;
  width?: number;
  height?: number;
  mime?: string;
  size?: number;
}

export interface StrapiSeo {
  title: string;
  description: string;
  keywords?: string;
  ogImage?: StrapiMedia;
  canonicalUrl?: string;
  robots?: string;
}

export interface StrapiEntity {
  id: number;
  documentId?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
}

// Global Types
export interface Global extends StrapiEntity {
  siteName: string;
  siteDescription: string;
  tagline: string;
  year_established: number;
  seo: StrapiSeo;
}

export interface Navigation extends StrapiEntity {
  primaryMenu: MenuItem[];
  footerMenu: MenuItem[];
}

export interface MenuItem {
  label: string;
  url: string;
  icon?: string;
  children?: MenuItem[];
}

export interface Footer extends StrapiEntity {
  brandDescription: string;
  columns: FooterColumn[];
  contact: ContactInfo;
  copyrightText: string;
}

export interface FooterColumn {
  title: string;
  links: MenuItem[];
}

export interface ContactInfo {
  email: string;
  phone: string;
  location: string;
}

// Product Types
export interface Product extends StrapiEntity {
  name: string;
  slug: string;
  series: string;
  description: string;
  shortDescription: string;
  category: "Precision Parts" | "Busbar Assemblies" | "Chassis Brackets" | "Molding Inserts";
  image: StrapiMedia;
  gallery?: StrapiMedia[];
  specifications: ProductSpec;
  pricing: ProductPricing;
  isPublished: boolean;
  seo: StrapiSeo;
}

export interface ProductSpec {
  tolerance: string;
  materials: string;
  lead_time: string;
  custom_specs: Array<{ label: string; value: string }>;
}

export interface ProductPricing {
  basePrice: number;
  currency: string;
  discount: number;
  unit: string;
}

// Portfolio Types
export interface Portfolio extends StrapiEntity {
  title: string;
  slug: string;
  description: string;
  category: "Aerospace" | "Automotive" | "Industrial";
  client: string;
  timeline: string;
  image: StrapiMedia;
  gallery?: StrapiMedia[];
  featured: boolean;
  challenge: string;
  solution: string;
  results: string;
  metrics: Array<{ label: string; value: string }>;
  seo: StrapiSeo;
}

// Machinery Types
export interface Machinery extends StrapiEntity {
  name: string;
  slug: string;
  label: string;
  description: string;
  order: number;
  image: StrapiMedia;
  specifications: Array<{ label: string; value: string }>;
  features: string[];
  precision: string;
  cycleTime: string;
}

// Page Types
export interface Page extends StrapiEntity {
  slug: string;
  title: string;
  isPublished: boolean;
  sections: PageSectionType[];
  seo: StrapiSeo;
  metadata: {
    layout: "default" | "darkBg" | "lightBg";
    customCss?: string;
  };
}

// Contact/Inquiry Types
export interface ContactSubmission extends StrapiEntity {
  fullName: string;
  email: string;
  projectRequirements?: string;
  submittedAt: string;
  status: "new" | "viewed" | "responded";
  notes?: string;
}
```

---

## Part 5: API Services & Hooks

### Strapi API Client
```typescript
// lib/api/strapiClient.ts

import { 
  Global, 
  Navigation, 
  Footer, 
  Product, 
  Portfolio, 
  Page, 
  Machinery,
  ContactSubmission 
} from '@/lib/types/strapi';

class StrapiClient {
  private baseUrl: string;

  constructor(baseUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337') {
    this.baseUrl = baseUrl;
  }

  // Global Config Fetches
  async getGlobal(): Promise<Global> {
    const response = await fetch(`${this.baseUrl}/api/global?populate=deep,2`);
    if (!response.ok) throw new Error('Failed to fetch global config');
    const { data } = await response.json();
    return data;
  }

  async getNavigation(): Promise<Navigation> {
    const response = await fetch(`${this.baseUrl}/api/navigation`);
    if (!response.ok) throw new Error('Failed to fetch navigation');
    const { data } = await response.json();
    return data;
  }

  async getFooter(): Promise<Footer> {
    const response = await fetch(`${this.baseUrl}/api/footer?populate=deep,2`);
    if (!response.ok) throw new Error('Failed to fetch footer');
    const { data } = await response.json();
    return data;
  }

  // Product Fetches
  async getProducts(filters?: any): Promise<Product[]> {
    const queryParams = new URLSearchParams({
      populate: 'deep,2',
      ...(filters && { filters: JSON.stringify(filters) }),
    });
    const response = await fetch(`${this.baseUrl}/api/products?${queryParams}`);
    if (!response.ok) throw new Error('Failed to fetch products');
    const { data } = await response.json();
    return data;
  }

  async getProductBySlug(slug: string): Promise<Product> {
    const response = await fetch(
      `${this.baseUrl}/api/products?filters[slug][$eq]=${slug}&populate=deep,2`
    );
    if (!response.ok) throw new Error('Failed to fetch product');
    const { data } = await response.json();
    return data[0];
  }

  // Portfolio Fetches
  async getPortfolios(featured?: boolean): Promise<Portfolio[]> {
    const filters = featured ? { featured: { $eq: true } } : {};
    const queryParams = new URLSearchParams({
      populate: 'deep,2',
      filters: JSON.stringify(filters),
    });
    const response = await fetch(`${this.baseUrl}/api/portfolios?${queryParams}`);
    if (!response.ok) throw new Error('Failed to fetch portfolios');
    const { data } = await response.json();
    return data;
  }

  // Machinery Fetches
  async getMachinery(): Promise<Machinery[]> {
    const response = await fetch(`${this.baseUrl}/api/machineries?populate=deep,2&sort=order:asc`);
    if (!response.ok) throw new Error('Failed to fetch machinery');
    const { data } = await response.json();
    return data;
  }

  // Page Fetches
  async getPageBySlug(slug: string): Promise<Page> {
    const response = await fetch(
      `${this.baseUrl}/api/pages?filters[slug][$eq]=${slug}&populate=deep,3`
    );
    if (!response.ok) throw new Error('Failed to fetch page');
    const { data } = await response.json();
    return data[0];
  }

  // Form Submission
  async submitContactForm(submission: Partial<ContactSubmission>): Promise<ContactSubmission> {
    const response = await fetch(`${this.baseUrl}/api/contact-submissions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: submission }),
    });
    if (!response.ok) throw new Error('Failed to submit form');
    const { data } = await response.json();
    return data;
  }
}

export const strapiClient = new StrapiClient();
```

### React Hooks
```typescript
// lib/hooks/useCms.ts

import { useQuery } from '@tanstack/react-query';
import type { Global, Navigation, Footer, Product, Page } from '@/lib/types/strapi';

export function useGlobal() {
  return useQuery({
    queryKey: ['global'],
    queryFn: () => strapiClient.getGlobal(),
    staleTime: 3600000, // 1 hour
  });
}

export function useNavigation() {
  return useQuery({
    queryKey: ['navigation'],
    queryFn: () => strapiClient.getNavigation(),
    staleTime: 3600000,
  });
}

export function useFooter() {
  return useQuery({
    queryKey: ['footer'],
    queryFn: () => strapiClient.getFooter(),
    staleTime: 3600000,
  });
}

export function useProducts(filters?: any) {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => strapiClient.getProducts(filters),
    staleTime: 1800000, // 30 mins
  });
}

export function useProduct(slug: string) {
  return useQuery({
    queryKey: ['product', slug],
    queryFn: () => strapiClient.getProductBySlug(slug),
    staleTime: 1800000,
  });
}

export function usePage(slug: string) {
  return useQuery({
    queryKey: ['page', slug],
    queryFn: () => strapiClient.getPageBySlug(slug),
    staleTime: 600000, // 10 mins
  });
}
```

---

## Part 6: Recommended Strapi Configuration

### Content Type Creation Steps (in Strapi Admin)

#### Step 1: Create Single Types
1. **Global**
   - Fields: siteName (text), siteDescription (text), tagline (text), year_established (number)
   - Relation: seo (component - see below)

2. **Navigation**
   - Fields: primaryMenu (dynamic zone or JSON), footerMenu (dynamic zone or JSON)

3. **Footer**
   - Fields: brandDescription (text), columns (repeatable component), contact (component)

4. **About**
   - Fields: title, tagline, description, longBiography, seo

5. **ContactSettings**
   - Fields: contactEmail, whatsappNumber, operatingHours, formFields

#### Step 2: Create Components
1. **SEO Component**
   ```
   Fields:
   - title (text, required)
   - description (text)
   - keywords (text)
   - ogImage (media)
   - canonicalUrl (text)
   - robots (text)
   ```

2. **MenuItem Component**
   ```
   Fields:
   - label (text, required)
   - url (text, required)
   - icon (text)
   - children (recursive MenuItems)
   ```

3. **ProductSpec Component**
   ```
   Fields:
   - tolerance (text)
   - materials (text)
   - lead_time (text)
   - custom_specs (repeatable: label, value)
   ```

#### Step 3: Create Collection Types

Created via the steps above with proper fields and relations.

---

## Part 7: Migration Strategy & Implementation Path

### Phase 1: CMS Setup (Week 1)
```bash
# 1. Delete all content from Strapi
# 2. Create all Single Types (global, navigation, footer, about, contact-settings)
# 3. Create all Components (seo, menuItem, productSpec, etc.)
# 4. Create all Collection Types (pages, sections, products, portfolios, machinery, team, testimonials)
# 5. Publish all schemas
```

### Phase 2: Data Migration (Week 2)
**Manual Entry Priority:**
1. `global` - 10 mins
2. `navigation` - 5 mins
3. `footer` - 10 mins
4. `about` - 10 mins
5. `contact-settings` - 5 mins
6. `products` (4 items) - 30 mins
7. `portfolios` (2 items) - 20 mins
8. `machinery` (4 items) - 20 mins

**OR use CSV/JSON import plugin:**
```json
// products.json
[
  {
    "name": "CNC Precision Parts",
    "slug": "cnc-precision-parts",
    "series": "SERIES-95",
    "description": "High-precision CNC-machined components...",
    ...
  }
]
```

### Phase 3: Frontend Integration (Week 3)

#### 3a. Update API Services
- Replace hardcoded data with `fetchFromStrapi()` calls
- Implement `strapiClient` with all typed methods
- Add error boundaries and loading states

#### 3b. Component Refactoring
```typescript
// Before
const navItems = [
  { href: '/', label: 'Home' },
  ...
];

// After
function Navbar() {
  const { data: navigation } = useNavigation();
  const items = navigation?.primaryMenu || [];
  
  return (
    <nav>
      {items.map(item => (
        <Link key={item.url} href={item.url}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
```

#### 3c. Page Generation
```typescript
// app/[slug]/page.tsx
export default async function DynamicPage({ params }: { params: { slug: string } }) {
  const page = await strapiClient.getPageBySlug(params.slug);
  
  return (
    <>
      {page.sections.map((section, idx) => (
        <ComponentRenderer key={idx} section={section} />
      ))}
    </>
  );
}
```

#### 3d. Create Component Renderer
```typescript
// components/sections/ComponentRenderer.tsx
export function ComponentRenderer({ section }: { section: PageSectionType }) {
  switch (section.__component) {
    case 'sections.hero':
      return <HeroSection {...(section as HeroSectionBlock)} />;
    case 'sections.gallery':
      return <GallerySection {...(section as GallerySectionBlock)} />;
    case 'sections.timeline':
      return <TimelineSection {...(section as TimelineSectionBlock)} />;
    // ... more cases
    default:
      return null;
  }
}
```

### Phase 4: Testing & Optimization (Week 4)
- Test all pages render correctly from CMS
- Verify SEO metadata is applied
- Check image optimization
- Verify ISR/caching strategy
- Performance audit

---

## Part 8: File Structure After Refactoring

```
app/
├── api/
│   ├── contact/route.ts              # Form submission endpoint
│   └── revalidate/route.ts           # On-demand ISR
├── [slug]/
│   └── page.tsx                      # Dynamic page renderer
├── products/
│   ├── page.tsx                      # Products listing (from CMS)
│   └── [slug]/page.tsx               # Product detail (from CMS)
├── portfolio/
│   └── [slug]/page.tsx               # Portfolio detail
├── layout.tsx                        # Global layout (Navbar from CMS)
└── page.tsx                          # Homepage (sections from CMS)

lib/
├── api/
│   └── strapiClient.ts               # Typed Strapi client
├── types/
│   └── strapi.ts                     # All TypeScript interfaces
├── hooks/
│   └── useCms.ts                     # React hooks for CMS data
└── strapi.ts                         # Existing fetch utilities

components/
├── layout/
│   ├── Navbar.tsx                    # CMS-driven navigation
│   └── Footer.tsx                    # CMS-driven footer
├── sections/
│   ├── ComponentRenderer.tsx          # Dynamic section renderer
│   ├── HeroSection.tsx               # Refactored for CMS
│   ├── GallerySection.tsx
│   ├── TimelineSection.tsx
│   ├── FormSection.tsx
│   └── ...                           # All sections refactored
└── ui/
    └── ...                           # Unchanged utility components
```

---

## Part 9: Immediate Action Items

### Priority 1: Permissions Fix (Today)
```sql
-- In Strapi SQLite database:
UPDATE up_roles SET all = true WHERE type = 'public';
UPDATE up_permissions BEGIN;
  -- Grant public role access to all collections
  INSERT INTO up_permissions_role_lnk (permission_id, role_id)
  SELECT id, (SELECT id FROM up_roles WHERE type = 'public') 
  FROM up_permissions;
COMMIT;
```

### Priority 2: Create Initial Content Types
1. Use Strapi Admin UI: Settings > Content-Type Builder
2. Create components first, then single/collection types
3. Test with curl:
```bash
curl http://localhost:1337/api/products
curl http://localhost:1337/api/portfolios
```

### Priority 3: Seed With Sample Data
```bash
# Create a seed script
node scripts/seed-cms.js
```

---

## Part 10: Performance & SEO Considerations

### ISR Strategy
```typescript
// app/page.tsx
export const revalidate = 3600; // Revalidate homepage every hour

// app/products/[slug]/page.tsx
export const dynamicParams = true;

export async function generateStaticParams() {
  const products = await strapiClient.getProducts();
  return products.map(p => ({ slug: p.slug }));
}
```

### SEO Head Component
```typescript
// components/SeoHead.tsx
export function SeoHead({ seo }: { seo: StrapiSeo }) {
  return (
    <>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      {seo.keywords && <meta name="keywords" content={seo.keywords} />}
      {seo.ogImage && <meta property="og:image" content={seo.ogImage.url} />}
      {seo.canonicalUrl && <link rel="canonical" href={seo.canonicalUrl} />}
    </>
  );
}
```

---

## Summary: Complete Strapi Schema

| Type | Name | Purpose |
|------|------|---------|
| **Single** | global | Site configuration |
| **Single** | navigation | Menu management |
| **Single** | footer | Footer content |
| **Single** | about | Company info |
| **Single** | contact-settings | Form configuration |
| **Collection** | pages | Dynamic page content |
| **Collection** | products | Product catalog |
| **Collection** | portfolios | Case studies |
| **Collection** | machinery | Equipment/capabilities |
| **Collection** | sections | Reusable page sections |
| **Collection** | team-members | Team profiles |
| **Collection** | testimonials | Customer reviews |
| **Collection** | contact-submissions | Form submissions |

This architecture makes Sampada Engineering 100% CMS-driven while maintaining performance, SEO, and developer experience.

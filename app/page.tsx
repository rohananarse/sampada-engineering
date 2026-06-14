import HeroSection from '@/components/sections/HeroSection';
import LegacyCounter from '@/components/sections/LegacyCounter';
import PortfolioGrid from '@/components/sections/PortfolioGrid';
import HomeContact from '@/components/sections/HomeContact';
import FeaturesSection from '@/components/sections/FeaturesSection';
import { fetchCollection, fetchFromStrapi, getStrapiMediaUrl } from '@/lib/strapi';
import type { About, Global, Product } from '@/lib/types/cms';

export const metadata = {
    title: 'SAMPADA ENGINEERING WORKS | Precision Defined',
    description: 'Precision engineering solutions for aerospace, automotive, and industrial sectors since 1995.',
};

export default async function Home() {
    const revalidateSeconds = Number(process.env.REVALIDATE_TIME || 3600);
    const fetchOptions = { next: { revalidate: revalidateSeconds } } as RequestInit;

    const products = await fetchCollection<Product>('products', {
        populate: ['image'],
        filters: { published: true },
        pagination: { pageSize: 6 },
        // @ts-ignore - fetchOptions forwarded for ISR
        fetchOptions,
    }).catch((err) => {
        console.error('Error fetching products:', err);
        return [];
    });

    const about = await fetchFromStrapi<About>('/about?populate=heroImage', fetchOptions)
        .then((res) => (Array.isArray(res.data) ? res.data[0] : res.data))
        .catch(() => null);

    const globalData = await fetchFromStrapi<Global>('/global', fetchOptions)
        .then((res) => (Array.isArray(res.data) ? res.data[0] : res.data))
        .catch(() => null);

    return (
        <>
            <HeroSection
                title={about?.title}
                description={about?.description || globalData?.siteDescription}
                tagline={about?.tagline}
                image={about?.heroImage ? getStrapiMediaUrl(about.heroImage) : undefined}
            />
            <PortfolioGrid products={products} />
            <LegacyCounter stats={globalData?.stats} />
            <FeaturesSection products={products} />
            <HomeContact siteName={globalData?.siteName} />
        </>
    );
}

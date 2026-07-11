import HeroSection from '@/components/sections/HeroSection';
import LegacyCounter from '@/components/sections/LegacyCounter';
import AboutHighlights from '@/components/sections/AboutHighlights';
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
            <AboutHighlights
                label={globalData?.portfolioLabel}
                title={globalData?.portfolioTitle}
                description={globalData?.portfolioDescription}
                cards={[
                    { icon: globalData?.aboutCard1Icon, title: globalData?.aboutCard1Title, description: globalData?.aboutCard1Description },
                    { icon: globalData?.aboutCard2Icon, title: globalData?.aboutCard2Title, description: globalData?.aboutCard2Description },
                    { icon: globalData?.aboutCard3Icon, title: globalData?.aboutCard3Title, description: globalData?.aboutCard3Description },
                ]}
            />
            <LegacyCounter
                stat1Value={globalData?.stat1Value}
                stat1Label={globalData?.stat1Label}
                stat2Value={globalData?.stat2Value}
                stat2Label={globalData?.stat2Label}
                stat3Value={globalData?.stat3Value}
                stat3Label={globalData?.stat3Label}
            />
            <FeaturesSection
                products={products}
                label={globalData?.featuresLabel}
                title={globalData?.featuresTitle}
                description={globalData?.featuresDescription}
            />
            <HomeContact siteName={globalData?.siteName} description={globalData?.contactDescription} />
        </>
    );
}

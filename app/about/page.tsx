import { fetchFromStrapi, getStrapiMediaUrl } from '@/lib/strapi';
import type { About } from '@/lib/types/cms';

export const metadata = {
    title: 'SAMPADA ENGINEERING WORKS | About Us',
    description: 'Three decades of precision engineering expertise serving aerospace, automotive, and heavy industry.',
};

export default async function AboutPage() {
    const revalidateSeconds = Number(process.env.REVALIDATE_TIME || 3600);
    const fetchOptions = { next: { revalidate: revalidateSeconds } } as RequestInit;

    const about = await fetchFromStrapi<About>('/about?populate=heroImage', fetchOptions)
        .then((res) => (Array.isArray(res.data) ? res.data[0] : res.data))
        .catch(() => null);

    const title = about?.title || 'Precision Engineering Since 1995';
    const tagline = about?.tagline || 'ISO 9001:2015 Certified Manufacturing Partner';
    const description = about?.description ||
        'From blanking tool sets to aerospace-grade busbar assemblies, Sampada Engineering Works combines three decades of metallurgical expertise with 5-axis CNC precision to deliver zero-defect components for the world\'s most demanding industries.';

    return (
        <main className="pt-16" style={{
            backgroundImage:
                'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
        }}>
            {/* Hero Section */}
            <section className="relative min-h-[500px] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        className="w-full h-full object-cover"
                        style={{ opacity: 0.35, filter: 'grayscale(0.2) contrast(1.1)' }}
                        src={about?.heroImage ? getStrapiMediaUrl(about.heroImage) : 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCCAsRHehUgMRnN2gtqUbLN2VZ69BwKdQKAzUgCfD4o018jkhC1Fs-Uf_CVSBshdCpjo9GJBRQRkvVMf3Gie8SCiRj6Z0H31pOpHo2ciu5ixtPgB-lgyVRp8GaFNlG_kUwHvTintwhw8LIKvDE3PC74a8dgbROx0L626-zR_Br2zBomoon0TdCGWcNCZInsz9HErLe53slyhKYxDH-SppYaytojZGHkI6yYLz3w4ieRrH45-gLJzVKTG-lvw_ob5yZIuaH6BJuLcw'}
                        alt="Sampada Engineering Works facility"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/40" />
                </div>
                <div className="relative z-10 px-5 md:px-16 w-full max-w-7xl mx-auto py-24">
                    <div className="max-w-2xl">
                        <span className="font-label-caps text-label-caps text-primary border-l-4 border-primary pl-4 mb-4 block">
                            {tagline}
                        </span>
                        <h1 className="font-headline-lg md:font-display-lg text-on-surface mb-6 leading-tight">
                            {title}
                        </h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                            {description}
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}

import HeroSection from '@/components/sections/HeroSection';
import LegacyCounter from '@/components/sections/LegacyCounter';
import PortfolioGrid from '@/components/sections/PortfolioGrid';
import ProcessTimeline from '@/components/sections/ProcessTimeline';
import HomeContact from '@/components/sections/HomeContact';

export const metadata = {
    title: 'SAMPADA ENGINEERING WORKS | Precision Defined',
    description: 'Precision engineering solutions for aerospace, automotive, and industrial sectors since 1995.',
};

export default function Home() {
    return (
        <>
            <HeroSection />
            <PortfolioGrid />
            <LegacyCounter />
            {/* <ProcessTimeline /> */}
            <HomeContact />
        </>
    );
}

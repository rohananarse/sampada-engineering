import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import SectionHeader from '@/components/ui/SectionHeader';

const features = [
    {
        title: 'CNC Turning Centers',
        description: 'Ultra-stable machining platforms engineered for exacting tolerances and high-volume production runs.',
        badge: 'Industrial',
    },
    {
        title: 'Industrial Mill Lines',
        description: 'Heavy-duty milling solutions with advanced motion control and cutting-edge automation technology.',
        badge: 'Power',
    },
    {
        title: 'Automated Assembly Cells',
        description: 'High-throughput robotic systems optimized for repeatable parts handling and quality assurance.',
        badge: 'Automation',
    },
];

export default function FeaturesSection() {
    return (
        <section className="bg-surface-dim py-20 sm:py-32">
            <div className="container">
                <SectionHeader
                    eyebrow="Our Product Range"
                    title="Built for Excellence"
                    description="Comprehensive machinery solutions designed for precision, reliability, and maximum production efficiency"
                />

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((feature) => (
                        <Card key={feature.title} variant="glass">
                            <Badge variant="primary" className="mb-4">
                                {feature.badge}
                            </Badge>
                            <h3 className="mb-3 text-headline-md text-white">
                                {feature.title}
                            </h3>
                            <p className="text-on-surface-variant">
                                {feature.description}
                            </p>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
}

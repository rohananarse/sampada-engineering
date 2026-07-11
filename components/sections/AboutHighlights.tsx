import Link from 'next/link';

interface AboutCard {
    icon: string;
    title: string;
    description: string;
}

export default function AboutHighlights({
    label,
    title,
    description,
    cards,
}: {
    label?: string;
    title?: string;
    description?: string;
    cards?: Partial<AboutCard>[];
}) {
    const defaultCards: AboutCard[] = [
        {
            icon: 'factory',
            title: 'Company Profile',
            description: 'Established in 1995, Sampada Engineering Works specializes in manufacturing precision Extrusion Profile Dies for industrial applications.',
        },
        {
            icon: 'flag',
            title: 'Our Mission',
            description: 'To provide quality industrial profiled dies and make steady progress in the field of Extrusion Dies.',
        },
        {
            icon: 'verified',
            title: 'Quality Assurance',
            description: 'We ensure every part not only meets requirements but exceeds expectations, backed by rigorous quality checks at every stage.',
        },
    ];

    const resolvedCards = defaultCards.map((defaultCard, index) => ({
        icon: cards?.[index]?.icon || defaultCard.icon,
        title: cards?.[index]?.title || defaultCard.title,
        description: cards?.[index]?.description || defaultCard.description,
    }));

    return (
        <section className="py-24 px-5 md:px-16" style={{
            backgroundImage:
                'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
        }}>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <span className="font-label-caps text-label-caps text-primary-container mb-2 block">{label || 'CORE CAPABILITIES'}</span>
                        <h3 className="font-headline-lg text-headline-lg">{title || 'Vision & Mission'}</h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                        {description || 'Our main aim is to provide quality industrial profiled dies, and make a steady progress in the field of Extrusion Dies.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {resolvedCards.map((card) => (
                        <div
                            key={card.title}
                            className="rounded-lg p-8 flex flex-col"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <span className="material-symbols-outlined text-primary-container text-4xl mb-6">{card.icon}</span>
                            <h4 className="font-headline-md text-headline-md mb-4">{card.title}</h4>
                            <p className="font-body-md text-body-md text-on-surface-variant mb-8">
                                {card.description}
                            </p>
                            <Link href="/about" className="mt-auto flex items-center gap-2 text-label-caps font-label-caps text-primary hover:gap-4 transition-all">
                                VIEW MORE <span className="material-symbols-outlined">arrow_forward</span>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

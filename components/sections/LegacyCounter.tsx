import type { Stat } from '@/lib/types/cms';

const DEFAULT_STATS: Stat[] = [
    { value: '30+', label: 'Years Experience' },
    { value: 'ISO', label: 'In-House Tool Room' },
    { value: '450+', label: 'Custom Engineering Projects' },
];

export default function LegacyCounter({ stats }: { stats?: Stat[] }) {
    const items = stats && stats.length > 0 ? stats : DEFAULT_STATS;

    return (
        <section className="bg-surface-container-low border-y border-outline-variant py-12 px-5 md:px-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                {items.map((stat) => (
                    <div key={stat.label} className="flex flex-col gap-1 border-l-2 border-primary-container pl-6">
                        <span className="font-display-lg text-headline-lg text-primary-container">{stat.value}</span>
                        <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">{stat.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

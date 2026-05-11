export const metadata = {
    title: 'SAMPADA ENGINEERING WORKS | Technical Product Catalog',
    description: 'Precision product catalog including blanking tool sets, busbar assemblies, chassis brackets, and molding inserts.',
};

const products = [
    {
        id: 1,
        series: 'SERIES-95',
        title: 'Blanking Tool Sets',
        description: 'High-velocity precision stamping dies engineered for extreme duty cycles and geometric consistency.',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBoa41DKuNQ2jynpZ7GF8ejt_5o7A3DnsIE20cxcrol68rMy6S1O0Xao-Uz73bQOcmn3aSzJk29jwrqyduBAMAaFezwhkEgUUdKYOHgMT4w9T9puDZlW3Cs4vCIwR6EYvhVcJek-vXfOAChot19OAbyNNtU4pvaRb404fE-5aDtFRNdpZk3Jx3OiNTkvW-prEnrIzjh1UKCtpsEhuMnPU_w06Up5CJ8yTI7GFrN_UelaQCR4QWFeJwVaBlw8wIdOZAL5SWF8aFsWP4',
        specs: [
            { label: 'MATERIAL', value: 'D2 HARDENED STEEL' },
            { label: 'TOLERANCE', value: '± 0.005 MM' },
            { label: 'LIFE CYCLE', value: '1M+ STROKES' },
        ],
        icon: 'settings_input_component',
    },
    {
        id: 2,
        series: 'ELEC-PRO',
        title: 'Busbar Assemblies',
        description: 'Low-resistance power distribution units for aerospace and heavy industrial switchgear applications.',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBwPKYPcKWqznYv7mpNLau4BDb3kHrvMCWqJ2YSdqY4eN-eV1t-m81p4yYzPBv6CguPLUx-fuUrDTYk2umj9RfCBeOujb5BO9jSelliZbnFLFibBjOzkdkaMeGP4XGp1NyriMSVH2q_Ler6oIyN-WLCRvxh5GXaOzx14nemcXIrCkSjKFcYgMfvOXScWJfjjB_7SJALKo4u6C1y_S5EaT-pLgck1lGbErz_NoJUUcqXlh3sKajdF7c4Y6M5R7NTHuqljsjwGRN6YY0',
        specs: [
            { label: 'CONDUCTIVITY', value: '101% IACS' },
            { label: 'PLATING', value: 'SILVER / NICKEL' },
            { label: 'AMPERAGE', value: 'UP TO 4000A' },
        ],
        icon: 'electric_bolt',
    },
    {
        id: 3,
        series: 'AUTO-FRAME',
        title: 'Chassis Brackets',
        description: 'Rigid structural components for vehicle frames, designed for high-stress vibration environments.',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDMwTlkbsj8Z8t8rohwEDV1_ASsaL1LWm6As41Pmb6WyyoMxya433lH0ZTK4gRrX6UWm7PWZEU60HDnAqgNcddItDOvbXw4TWGMjRFdsLuowOeLyKpufRavM9o5IS7JrtqbQFEaOFEN3Q6LPtADXXIcC2QXNE4aK6k-WtVaXBZs5KcTXwa4SZjjccayzJMsY2c2j41Ss-WG-cAeFTWWLnV3e5ttx9PxR--SyIcpPW_7Jjpz9548hXbqs7gjdu4J2ZlNTNkHFTdGJDw',
        specs: [
            { label: 'YIELD STRENGTH', value: '550 MPA' },
            { label: 'TREATMENT', value: 'POWDER COAT' },
            { label: 'MOUNTING', value: 'M12 BOLT PATTERN' },
        ],
        icon: 'directions_car',
    },
    {
        id: 4,
        series: 'MICRO-FAB',
        title: 'Molding Inserts',
        description: 'Precision knurled inserts for plastic injection molding, ensuring permanent thread integrity.',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuBJS-y9d02fdXbHaxUoNTH3srhCEhyKlz3JOF-yk_LVaNQ8b0QJZYTLnDxMrr0-aU2DbyQzqHMPbuEiLi5gpkxUgAjWzkZQ0ZPsv6c_Y3Lu3ZJMs_c2UuldtsmgP1venYHAQkcOeg2xXsi72iUbkN7D55C2u39GIEL4iX3hb2Oyflt6P2NfEyqRl3D1Qa9wfkmtMne0SddH56BOcw0qMHAFUkD1aZNwaGMcriNxfWQS3ODMqijYjtW2mC4S0FfQ4uX63silchjDVKc',
        specs: [
            { label: 'INTERNAL THREAD', value: 'M3 - M8 RANGE' },
            { label: 'KNURLING', value: 'DIAMOND/STRAIGHT' },
            { label: 'PULL-OUT RES.', value: 'HIGH TORQUE' },
        ],
        icon: 'hardware',
    },
];

export default function ProductsPage() {
    return (
        <main
            className="pt-24 pb-32 px-5 md:px-16 min-h-screen"
            style={{
                backgroundImage:
                    'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
            }}
        >
            <div className="max-w-7xl mx-auto">
                {/* Hero Section & Category Filters */}
                <section className="mb-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-2 border-l-4 border-primary pl-6 mb-6">
                        <div>
                            <span className="font-label-caps text-label-caps text-primary uppercase">Precision Defined</span>
                            <h2 className="font-headline-lg text-headline-lg">Technical Product Catalog</h2>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <button className="px-6 py-2 bg-primary-container text-on-primary-container font-label-caps text-label-caps rounded-lg">
                                ALL UNITS
                            </button>
                            <button
                                className="px-6 py-2 font-label-caps text-label-caps text-on-surface-variant rounded-lg hover:text-primary transition-colors"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }}
                            >
                                SHEET METAL
                            </button>
                            <button
                                className="px-6 py-2 font-label-caps text-label-caps text-on-surface-variant rounded-lg hover:text-primary transition-colors"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }}
                            >
                                ELECTRICAL
                            </button>
                            <button
                                className="px-6 py-2 font-label-caps text-label-caps text-on-surface-variant rounded-lg hover:text-primary transition-colors"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }}
                            >
                                AUTOMOTIVE
                            </button>
                        </div>
                    </div>
                </section>

                {/* Product Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <article
                            key={product.id}
                            className="group hover:border-primary/50 transition-all duration-300 rounded-lg overflow-hidden"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    src={product.image}
                                    alt={product.title}
                                />
                                <div className="absolute top-4 right-4 bg-primary text-on-primary font-label-caps text-[10px] px-2 py-1 tracking-widest">
                                    {product.series}
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="font-headline-md text-2xl mb-2">{product.title}</h3>
                                <p className="text-on-surface-variant font-body-md mb-6 line-clamp-2">
                                    {product.description}
                                </p>
                                <div className="space-y-3">
                                    {product.specs.map((spec) => (
                                        <div key={spec.label} className="flex justify-between border-b border-white/5 pb-2">
                                            <span className="font-label-caps text-label-caps text-outline">{spec.label}</span>
                                            <span className="font-label-caps text-label-caps text-on-surface">{spec.value}</span>
                                        </div>
                                    ))}
                                </div>
                                <button className="mt-8 w-full py-3 border border-primary text-primary font-label-caps text-label-caps hover:bg-primary hover:text-on-primary transition-all duration-300 flex items-center justify-center gap-2 rounded">
                                    <span className="material-symbols-outlined text-[18px]">{product.icon}</span>
                                    VIEW DATA SHEET
                                </button>
                            </div>
                        </article>
                    ))}

                    {/* Custom Fabrication Card */}
                    <div
                        className="p-6 flex flex-col items-center justify-center text-center space-y-4 border-dashed border-outline-variant rounded-lg hover:border-primary transition-all group"
                        style={{
                            background: 'rgba(36, 36, 36, 0.7)',
                            backdropFilter: 'blur(12px)',
                            border: '1px dashed rgba(255, 255, 255, 0.1)',
                        }}
                    >
                        <span className="material-symbols-outlined text-primary text-5xl group-hover:scale-110 transition-transform">add_circle</span>
                        <div>
                            <h3 className="font-headline-md text-xl">Custom Fabrication</h3>
                            <p className="text-on-surface-variant text-sm mt-2">
                                Need a bespoke engineering solution?
                                <br />
                                Consult our technical desk.
                            </p>
                        </div>
                        <button className="px-6 py-2 bg-white/5 hover:bg-white/10 text-on-surface font-label-caps text-label-caps rounded transition-colors">
                            SUBMIT BLUEPRINTS
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}

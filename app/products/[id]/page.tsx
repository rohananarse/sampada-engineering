import Link from 'next/link'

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
]

export default function ProductDetailPage({ params }: { params: { id: string } }) {
    const id = parseInt(params.id, 10)
    const product = products.find((p) => p.id === id)

    if (!product) {
        return (
            <main className="pt-24 px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="font-headline-lg text-headline-lg mb-4">Product not found</h2>
                    <p className="text-on-surface-variant mb-6">The requested product does not exist.</p>
                    <Link href="/products" className="text-primary font-label-caps">Return to catalog</Link>
                </div>
            </main>
        )
    }

    return (
        <main className="pt-24 pb-32 px-5 md:px-16 min-h-screen">
            <div className="max-w-4xl mx-auto">
                <div className="mb-8">
                    <Link href="/products" className="text-primary font-label-caps">
                        ← Back to catalog
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    <div className="md:col-span-2">
                        <img src={product.image} alt={product.title} className="w-full h-80 object-cover rounded-lg" />
                    </div>
                    <div>
                        <div className="mb-4">
                            <span className="font-label-caps text-label-caps text-primary uppercase">{product.series}</span>
                            <h1 className="font-headline-lg text-headline-lg mt-2">{product.title}</h1>
                        </div>
                        <p className="text-on-surface-variant mb-6">{product.description}</p>

                        <div className="space-y-3">
                            {product.specs.map((spec) => (
                                <div key={spec.label} className="flex justify-between border-b border-white/5 pb-2">
                                    <span className="font-label-caps text-label-caps text-outline">{spec.label}</span>
                                    <span className="font-label-caps text-label-caps text-on-surface">{spec.value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-8">
                            <button className="px-6 py-2 border border-primary text-primary font-label-caps text-label-caps rounded">Request Quote</button>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    )
}

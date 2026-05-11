export const metadata = {
    title: 'SAMPADA ENGINEERING - Precision Machinery & Capabilities',
    description: 'High-precision machinery and industrial equipment including blanking systems, forming solutions, and in-house tooling.',
};

const machineryData = [
    {
        id: 1,
        order: 'first',
        label: '01 — BLANKING SYSTEMS',
        title: 'High-Speed Blanking Unit',
        description:
            'Our primary blanking lines deliver exceptional throughput with micron-level accuracy. Optimized for high-tensile steel and aerospace alloys, ensuring zero-defect material preparation.',
        specs: [
            { label: 'CAPACITY', value: '500 TONS' },
            { label: 'MAX WIDTH', value: '1250 MM' },
            { label: 'TOLERANCE', value: '±0.02 MM' },
            { label: 'CYCLE TIME', value: '1.2 SEC' },
        ],
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCWM_QETBNigM-bm25_VrT8t-MdS4jcEt7vTOvJWIW2MDnIAmsn3Q_tmLhqkQaXy032DP2pMAbcNX0025bGO6g_EyUzp9uzvhNI3YXkddn6L7HpJmmyIMft4S4g2D9qSD_UqjSy3hmlwD610hOYJPOarX2F7eRGh3fHhrTC9c11bgc_bmHTxnTOs-FhIUSdg5zXqPXfhzVLB6JR2309VbJKj8jqMxuv4cwfGz2PzjUiJiGTmavjd6ooGCFsagooHTwgXCRPOQuRriQ',
    },
    {
        id: 2,
        order: 'second',
        label: '02 — FORMING SOLUTIONS',
        title: 'CNC Bending Press',
        description:
            'Automated multi-axis bending units providing complex geometries for structural aerospace components and automotive chassis parts. Integrated spring-back compensation for perfect repetition.',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuCUcwgcaX-kZpVxEs02-6_iK7s2VT57GFKQ_d3oEJFjqynKz7WnLu_tOx7vpRXNpvoieHHieAx8GZtaU3PmI3l-XbvYTReje-Yue7hYY2zEIerGiJ5VXIz2Moip2eY2jkaf0qrUHJq7LTzIsoCs46zKL9gcijibeK-pmLHHtq3-yzu3e2X5ZbNn9vVGYi_hWZLrMPwYuoBO29NbgIin31dfFr8FYwCPyYxxSSn-847E0hSUbl4GR9GCpjfmIMFyqqzy7p2mU1mNj8o',
        features: [
            '6-Axis CNC Automated Positioning',
            'Deep Drawing & Complex Contouring',
            'Real-time Laser Angle Measuring',
        ],
    },
];

const toolRoomCards = [
    {
        title: 'Advanced Metallurgy',
        description:
            'Our tool room utilizes vacuum-hardened HCHCr and Tungsten Carbide for longevity and precision.',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDPGuInKZoMN6GkRZGfYoXzeOb2qKA2w560aUS8iR1BeWhmRLzpoZ7HvwGw7nplvu08xZvehGyInOngLG4XWes-hgy65v3H_RGKae8T9LmiJQrPp-71imeaos5Bn1djMcA3-vGSS_38pUcfX1U9RjkX_47vUEN0VeCvgVtxKvS9r5KQjz3vzh2rkrYCDakJH6-80j54tD1f2xSY5RkGEEooS_PPPeZScEl1LQPBfRXa66rWOY8UuG-C4UdP4Bk8Rbn26DqVqOB8DTo',
        type: 'image',
    },
    {
        certification: 'ISO 9001:2015 CERTIFIED',
        title: 'Quality Protocols',
        description:
            'Every die set undergoes a 50-point inspection protocol using CMM and profile projectors before production launch.',
        type: 'card',
    },
    {
        title: 'EDM CAPABILITY',
        description:
            'Wire-cut EDM machines capable of producing intricate shapes in hardened materials with 5-micron repeatability.',
        precision: '0.005 MM',
        type: 'precision',
    },
    {
        title: 'VMC Machining',
        description:
            'High-speed Vertical Machining Centers for rapid prototyping and die-base preparation.',
        image:
            'https://lh3.googleusercontent.com/aida-public/AB6AXuDQMjEYMITUQBAhEwFkGCa_k_zNBNBKbhC3La3lou_KbbF3ilvv4NLTWyuHvcTo8M663NXZRwLvXzNUkzDmG7X_wuskiV3JDR4_5uAvnM5152YhYhBOC7oPO8T9uE2OWIR4A-jI1kMJCTAHO8bttH02P14Z4tffSABXW4IYRtT1LPfcs8CfkwoNlnLxLBkOoQPs79PlG8yjh5I6UEJPyOT7KOF0hvXNdiGif0gohJueoYAMMGCPTMBl3AClyMdbtoghqMX0KBTGtOQ',
        type: 'vmc',
    },
];

export default function CapabilitiesPage() {
    return (
        <main className="pt-16" style={{
            backgroundImage:
                'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
        }}>
            {/* Hero Section */}
            <section
                className="relative h-[716px] flex items-center overflow-hidden"
            >
                <div className="absolute inset-0 z-0">
                    <img
                        className="w-full h-full object-cover"
                        style={{ opacity: 0.5 }}
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuAC2CiKL_FB7bd7Odk0kkplwNLP5ScTMgP8FP--heA_mez2iQ98jOQyLiWW33nJPEUUXBmwqcRufM6hMpinKEAdwTdLEgDn3JUd_oNKyLGtH89wLU6itgGjr8LWv-FcD_aJaWbeEsQtXDoESZbcsl8BQEc6prVXJOAwYPaXyWDR5BYtfAZ-Q7jTZ5b-FmpzrxG9hlE6n8-Ue16MHafuZZW6amfNkvq5rAD4DfXZalw5Vg0pe3FU1UaTw92h_HEzZq6cHohZNzI6C-o"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
                </div>
                <div className="relative z-10 px-5 md:px-16 w-full max-w-7xl mx-auto">
                    <div className="max-w-2xl">
                        <span className="font-label-caps text-label-caps text-primary border-l-4 border-primary pl-4 mb-4 block">ESTABLISHED 1995</span>
                        <h1 className="font-headline-lg md:font-display-lg text-on-surface mb-6 leading-tight">
                            PRECISION <br /> MACHINERY <br /> <span className="text-primary">&amp; CAPABILITIES</span>
                        </h1>
                        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg mb-8">
                            High-stakes heavy engineering where precision is our only currency. Modern infrastructure for aerospace, automotive, and industrial tooling.
                        </p>
                        <button className="bg-primary-container text-on-primary-container px-8 py-4 font-label-caps text-label-caps shadow-2xl shadow-primary/20 hover:scale-105 transition-transform">
                            EXPLORE INVENTORY
                        </button>
                    </div>
                </div>
            </section>

            {/* Machinery Showcases */}
            {machineryData.map((machinery) => (
                <section
                    key={machinery.id}
                    className={`py-24 px-5 md:px-16 ${machinery.order === 'second' ? 'bg-surface-container-low' : ''}`}
                >
                    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        <div className={machinery.order === 'second' ? 'md:order-2' : 'md:order-1'}>
                            <div
                                className="p-8 rounded-lg"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    boxShadow: 'inset 0 0 20px rgba(255, 107, 0, 0.05)',
                                }}
                            >
                                <span className="font-label-caps text-label-caps text-primary mb-4 block">{machinery.label}</span>
                                <h2 className="font-headline-lg text-headline-lg text-on-surface mb-6">{machinery.title}</h2>
                                <p className="font-body-md text-body-md text-on-surface-variant mb-8 leading-relaxed">
                                    {machinery.description}
                                </p>

                                {machinery.specs && (
                                    <div className="grid grid-cols-2 gap-6 border-t border-outline-variant pt-8">
                                        {machinery.specs.map((spec) => (
                                            <div key={spec.label}>
                                                <span className="font-label-caps text-[10px] text-outline block mb-1">{spec.label}</span>
                                                <span className="font-headline-md text-headline-md text-on-surface">{spec.value}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}

                                {machinery.features && (
                                    <ul className="space-y-4 mt-8">
                                        {machinery.features.map((feature) => (
                                            <li key={feature} className="flex items-center gap-3">
                                                <span className="material-symbols-outlined text-primary text-sm">check_circle</span>
                                                <span className="text-on-surface font-body-md">{feature}</span>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </div>
                        </div>
                        <div className={machinery.order === 'second' ? 'md:order-1' : 'md:order-2'}>
                            <div className="relative group">
                                <div
                                    className="absolute -inset-1 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000"
                                    style={{ background: 'rgba(255, 107, 0, 0.2)' }}
                                />
                                <img
                                    className="relative rounded-lg w-full aspect-[4/3] object-cover"
                                    style={{
                                        filter: 'grayscale(0.2)',
                                        transition: 'all 0.5s duration-500',
                                    }}
                                    src={machinery.image}
                                    alt={machinery.title}
                                />
                            </div>
                        </div>
                    </div>
                </section>
            ))}

            {/* In-House Tool Room */}
            <section className="py-24 px-5 md:px-16">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-16 text-center">
                        <span className="font-label-caps text-label-caps text-primary block mb-2">PRECISION ECOSYSTEM</span>
                        <h2 className="font-headline-lg text-headline-lg text-on-surface">In-House Tool Room</h2>
                        <div className="w-24 h-1 bg-primary mx-auto mt-4" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Card 1 - Large image */}
                        <div
                            className="md:col-span-2 rounded-lg overflow-hidden relative group h-80"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <img
                                className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
                                src={toolRoomCards[0].image}
                                alt={toolRoomCards[0].title}
                            />
                            <div className="absolute inset-0 p-8 flex flex-col justify-end bg-gradient-to-t from-background to-transparent">
                                <h3 className="font-headline-md text-headline-md text-on-surface mb-2">{toolRoomCards[0].title}</h3>
                                <p className="text-on-surface-variant max-w-md">{toolRoomCards[0].description}</p>
                            </div>
                        </div>

                        {/* Card 2 - Quality Protocols */}
                        <div
                            className="p-8 rounded-lg flex flex-col justify-between"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                backgroundColor: 'rgba(255, 107, 0, 0.05)',
                                borderLeft: '4px solid rgba(255, 107, 0, 0.2)',
                            }}
                        >
                            <div>
                                <span className="material-symbols-outlined text-primary text-4xl mb-6">verified</span>
                                <h3 className="font-headline-md text-headline-md text-on-surface mb-4">{toolRoomCards[1].title}</h3>
                                <p className="text-on-surface-variant font-body-md">{toolRoomCards[1].description}</p>
                            </div>
                            <div className="mt-8">
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-2 h-2 rounded-full bg-primary" style={{ animation: 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite' }} />
                                    <span className="font-label-caps text-[10px] text-primary">{toolRoomCards[1].certification}</span>
                                </div>
                            </div>
                        </div>

                        {/* Card 3 - EDM */}
                        <div
                            className="p-8 rounded-lg"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <h4 className="font-label-caps text-label-caps text-primary mb-4">EDM CAPABILITY</h4>
                            <p className="text-on-surface-variant mb-6">{toolRoomCards[2].description}</p>
                            <div className="flex items-baseline gap-1">
                                <span className="font-display-lg text-headline-lg text-on-surface">{toolRoomCards[2].precision}</span>
                            </div>
                            <span className="text-[10px] text-outline font-label-caps uppercase">Standard Precision Threshold</span>
                        </div>

                        {/* Card 4 - VMC */}
                        <div
                            className="md:col-span-2 rounded-lg overflow-hidden relative group"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                                <div className="p-8 flex flex-col justify-center">
                                    <h3 className="font-headline-md text-headline-md text-on-surface mb-4">{toolRoomCards[3].title}</h3>
                                    <p className="text-on-surface-variant font-body-md mb-6">{toolRoomCards[3].description}</p>
                                    <a
                                        className="text-primary font-label-caps text-label-caps flex items-center gap-2 group-hover:gap-4 transition-all"
                                        href="#"
                                    >
                                        TECHNICAL CAPABILITIES <span className="material-symbols-outlined">arrow_forward</span>
                                    </a>
                                </div>
                                <div className="relative bg-surface-container-highest">
                                    <img className="w-full h-full object-cover" src={toolRoomCards[3].image} alt={toolRoomCards[3].title} />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

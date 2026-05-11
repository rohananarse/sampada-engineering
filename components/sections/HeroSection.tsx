export default function HeroSection() {
    return (
        <section className="min-h-[870px] flex flex-col md:flex-row overflow-hidden pt-16">
            {/* Content Left */}
            <div
                className="w-full md:w-1/2 flex flex-col justify-center px-5 md:px-16 py-12 relative border-r border-white/5"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
                    backgroundSize: '32px 32px',
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-transparent z-0" />
                <div className="relative z-10">
                    <div className="mb-2 flex items-center gap-2">
                        <span className="h-[2px] w-8 bg-primary-container" />
                        <span className="font-label-caps text-label-caps text-primary-container">ESTABLISHED 1995</span>
                    </div>
                    <h2 className="font-headline-lg md:font-display-lg mb-6 max-w-xl">
                        Precision <span className="text-primary-container">Engineering</span> Since 1995
                    </h2>
                    <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-lg">
                        Delivering high-stakes mechanical solutions for aerospace, automotive, and heavy industry sectors with nanometer accuracy.
                    </p>
                    <div className="flex flex-wrap gap-2">
                        <button className="bg-primary-container text-on-primary-container px-8 py-4 font-label-caps text-label-caps font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary-container/20">
                            VIEW PORTFOLIO
                        </button>
                        <button className="border border-outline-variant bg-white/5 backdrop-blur-sm px-8 py-4 font-label-caps text-label-caps text-on-surface hover:bg-white/10 transition-all">
                            TECHNICAL SPECS
                        </button>
                    </div>
                </div>
            </div>

            {/* Image Right */}
            <div className="w-full md:w-1/2 relative min-h-[400px] md:min-h-0">
                <img
                    alt="Engineering Excellence"
                    className="absolute inset-0 w-full h-full object-cover"
                    style={{
                        filter: 'grayscale(0.2) contrast(1.1)',
                    }}
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCCAsRHehUgMRnN2gtqUbLN2VZ69BwKdQKAzUgCfD4o018jkhC1Fs-Uf_CVSBshdCpjo9GJBRQRkvVMf3Gie8SCiRj6Z0H31pOpHo2ciu5ixtPgB-lgyVRp8GaFNlG_kUwHvTintwhw8LIKvDE3PC74a8dgbROx0L626-zR_Br2zBomoon0TdCGWcNCZInsz9HErLe53slyhKYxDH-SppYaytojZGHkI6yYLz3w4ieRrH45-gLJzVKTG-lvw_ob5yZIuaH6BJuLcw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-transparent to-transparent" />
            </div>
        </section>
    );
}

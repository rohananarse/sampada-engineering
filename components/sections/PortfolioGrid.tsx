import Link from 'next/link'

export default function PortfolioGrid() {
    return (
        <section className="py-24 px-5 md:px-16" style={{
            backgroundImage:
                'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
        }}>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <span className="font-label-caps text-label-caps text-primary-container mb-2 block">CORE CAPABILITIES</span>
                        <h3 className="font-headline-lg text-headline-lg">Engineering Portfolio</h3>
                    </div>
                    <p className="font-body-md text-body-md text-on-surface-variant max-w-sm">
                        Advanced machining and assembly solutions designed for critical failure-proof applications.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    {/* Card 1 - 8 cols */}
                    <div
                        className="md:col-span-8 group relative overflow-hidden h-[400px] rounded-lg"
                        style={{
                            background: 'rgba(36, 36, 36, 0.7)',
                            backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            boxShadow: '0 0 32px rgba(255, 107, 0, 0.15)',
                        }}
                    >
                        <img
                            alt="Sheet Metal"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            style={{ opacity: 0.4 }}
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDCJv_zSoWTkertOJJzYMv0mfZlP361toDuY-om_ueQO-QLj61nRLvTvoX00CzkrfM0yBfWYwmgUXIdWOotnqTDyl5OuBrM2f172duq5NmRd9ZXV33twY-7qt0JGkCeOY3AK83b4oYJGrNK6n4Lpg3lAY1xqnXw6bz8dvsG3hp6dJv4bvA5g-7iy8diw5Luj0h5a4f0P90gVK2903Xz1UA1VOv4F3ife58NoTXku6rPiHjVNne969BjpdCCSw_Apk4ltYfxClkJg-I"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 p-8">
                            <span className="font-label-caps text-label-caps text-primary-container mb-2 block">MANUFACTURING</span>
                            <h4 className="font-headline-md text-headline-md mb-4">Precision Sheet Metal</h4>
                            <Link href="/products/1" className="flex items-center gap-2 text-label-caps font-label-caps text-primary hover:gap-4 transition-all">
                                EXPLORE DETAILS <span className="material-symbols-outlined">arrow_forward</span>
                            </Link>
                        </div>
                    </div>

                    {/* Card 2 - 4 cols */}
                    <div
                        className="md:col-span-4 group relative overflow-hidden h-[400px] rounded-lg"
                        style={{
                            background: 'rgba(36, 36, 36, 0.7)',
                            backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                        }}
                    >
                        <img
                            alt="Tooling"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            style={{ opacity: 0.3 }}
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR6EKFXXeLcVjQzZoZD0qGAgAZ35lMTF5l6sbKGZy1cdHJ9CuO-RsdlXsWeuS-6TtAry_4Nn8Uoh5vBaGCiMB9fTQIUuxxQH5Y9qEYdqYhAZUsijqwdAMVdvhp_7JMGYaI2bS55q3Nr0LiElCFs1e3KXXyo9JBULXQnQzlJ9YXHPYb6Lk41Sp4LpmRaNSqWHX-HNUeDTA4PWF4_63G3q9Kt9AeRPQsX0UXd0A-2YatMaQ3f8VUGEZpa3ix2Eyzz-Ix5Mz2sZ3SoAI"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                        <div className="absolute bottom-0 left-0 p-8">
                            <span className="font-label-caps text-label-caps text-primary-container mb-2 block">ENGINEERING</span>
                            <h4 className="font-headline-md text-headline-md mb-4">Advanced Tooling</h4>
                            <Link href="/products/2" className="flex items-center gap-2 text-label-caps font-label-caps text-primary hover:gap-4 transition-all">
                                VIEW SPECS <span className="material-symbols-outlined">arrow_forward</span>
                            </Link>
                        </div>
                    </div>

                    {/* Card 3 - 4 cols */}
                    {/* <div
                        className="md:col-span-4 relative overflow-hidden h-[350px] rounded-lg flex flex-col justify-end"
                        style={{
                            background: 'rgba(36, 36, 36, 0.7)',
                            backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                            backgroundColor: '#20201f',
                        }}
                    >
                        <div className="p-8">
                            <span className="font-label-caps text-label-caps text-primary-container mb-2 block">ENGINEERING</span>
                            <h4 className="font-headline-md text-headline-md mb-2">Defense Specs</h4>
                            <p className="font-body-md text-body-md text-on-surface-variant mb-6">MIL-SPEC compliant component manufacturing for high-stress environments.</p>
                            <span className="material-symbols-outlined text-primary-container text-4xl">verified</span>
                        </div>
                    </div> */}

                    {/* Card 4 - 8 cols */}
                    {/* <div
                        className="md:col-span-8 group relative overflow-hidden h-[350px] rounded-lg"
                        style={{
                            background: 'rgba(36, 36, 36, 0.7)',
                            backdropFilter: 'blur(12px)',
                            border: '1px solid rgba(255, 255, 255, 0.1)',
                        }}
                    >
                        <img
                            alt="Assembly"
                            className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                            style={{ opacity: 0.2 }}
                            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBbgnFR28S38dpxQX3R2_OAENa4gkwmlwne0QScZeaRNxdXb1o4c8eJS7UQKen80XN9I1PjVCt1vhWujlnqy_GcnpLoxWBMzhWvNENOno2kTp-E-bxWdqFjZB20VRbXFpdJpwGQGTSLTgDCOfNOVcgT423A3mJNfdrc5uGQx6kx1BRf5O4qmlQVWu2QUf3BAmNPd-g6JBAZHdnrWSUzjgTciaO8T_urbjmpROTBCtMUCnw5ENq1x2eRolnX2uqCPG3BqDsSW90ikcQ"
                        />
                        <div className="absolute inset-0 p-8 flex flex-col justify-center max-w-lg">
                            <h4 className="font-headline-md text-headline-md mb-4">Modular Assembly</h4>
                            <p className="font-body-md text-body-md text-on-surface-variant mb-6">Streamlined integration for complex sub-systems across various industrial platforms.</p>
                            <Link href="/products/4" className="w-fit border border-primary-container text-primary-container px-6 py-2 font-label-caps text-label-caps hover:bg-primary-container hover:text-on-primary-container transition-all">
                                LEARN PROCESS
                            </Link>
                        </div>
                    </div> */}
                </div>
            </div>
        </section>
    );
}

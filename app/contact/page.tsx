export const metadata = {
    title: 'SAMPADA ENGINEERING - Request Engineering Quote',
    description: 'Contact our engineering team for precision manufacturing quotes and technical consultations.',
};

export default function ContactPage() {
    return (
        <div className="flex min-h-screen pt-16" style={{
            backgroundImage:
                'linear-gradient(rgba(255, 255, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
        }}>
            {/* NavigationDrawer (Desktop) */}
            <aside className="hidden md:flex flex-col p-2 h-full w-80 fixed left-0 bg-surface-container border-r border-outline-variant shadow-2xl z-40">
                <div className="mb-6">
                    <p className="font-headline-md text-primary p-2">ENGINEERING WORKS</p>
                </div>
                <nav className="flex flex-col gap-2">
                    <a
                        className="flex items-center gap-4 p-4 text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-transform duration-300"
                        href="#"
                    >
                        <span className="material-symbols-outlined">precision_manufacturing</span>
                        Precision Machining
                    </a>
                    <a
                        className="flex items-center gap-4 p-4 text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-transform duration-300"
                        href="#"
                    >
                        <span className="material-symbols-outlined">rocket_launch</span>
                        Aerospace Components
                    </a>
                    <a
                        className="flex items-center gap-4 p-4 text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-transform duration-300"
                        href="#"
                    >
                        <span className="material-symbols-outlined">build</span>
                        Tooling Solutions
                    </a>
                    <a
                        className="flex items-center gap-4 p-4 text-on-surface-variant font-label-caps text-label-caps hover:text-primary transition-transform duration-300"
                        href="#"
                    >
                        <span className="material-symbols-outlined">history_edu</span>
                        Legacy Portfolio
                    </a>
                    <a
                        className="flex items-center gap-4 p-4 bg-secondary-container text-on-secondary-container rounded-lg font-label-caps text-label-caps transition-transform duration-300"
                        href="#"
                    >
                        <span className="material-symbols-outlined">request_quote</span>
                        Contact Engineering
                    </a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-80">
                <div className="max-w-7xl mx-auto px-5 md:px-16 py-6">
                    <section className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mt-8">
                        {/* Left Column */}
                        <div className="md:col-span-5 space-y-6">
                            <div>
                                <span className="font-label-caps text-label-caps text-primary mb-2 block">ESTABLISHED 1995</span>
                                <h1 className="font-display-lg text-headline-lg text-on-surface leading-tight">Partner with Precision</h1>
                                <p className="font-body-lg text-on-surface-variant mt-4 leading-relaxed">
                                    Our engineering facility is equipped to handle complex aerospace and industrial requirements. Reach out to our technical leads for direct consultation.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 gap-4">
                                {/* WhatsApp */}
                                <div
                                    className="p-6 rounded-lg flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group"
                                    style={{
                                        background: 'rgba(36, 36, 36, 0.7)',
                                        backdropFilter: 'blur(12px)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                    }}
                                >
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="w-12 h-12 rounded-full flex items-center justify-center"
                                            style={{ background: 'rgba(255, 107, 0, 0.1)' }}
                                        >
                                            <span className="material-symbols-outlined text-primary">chat</span>
                                        </div>
                                        <div>
                                            <p className="font-label-caps text-label-caps text-on-surface-variant">WHATSAPP BUSINESS</p>
                                            <p className="font-headline-md text-on-surface text-lg">+91 98200 00000</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                        arrow_forward
                                    </span>
                                </div>

                                {/* Email */}
                                <div
                                    className="p-6 rounded-lg flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group"
                                    style={{
                                        background: 'rgba(36, 36, 36, 0.7)',
                                        backdropFilter: 'blur(12px)',
                                        border: '1px solid rgba(255, 255, 255, 0.1)',
                                    }}
                                >
                                    <div className="flex items-center gap-4">
                                        <div
                                            className="w-12 h-12 rounded-full flex items-center justify-center"
                                            style={{ background: 'rgba(255, 107, 0, 0.1)' }}
                                        >
                                            <span className="material-symbols-outlined text-primary">mail</span>
                                        </div>
                                        <div>
                                            <p className="font-label-caps text-label-caps text-on-surface-variant">ENGINEERING INQUIRIES</p>
                                            <p className="font-headline-md text-on-surface text-lg">sampada_engg@rediffmail.com</p>
                                        </div>
                                    </div>
                                    <span className="material-symbols-outlined text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                        arrow_forward
                                    </span>
                                </div>
                            </div>

                            {/* Hours */}
                            <div
                                className="p-6 rounded-lg overflow-hidden relative border-l-4 border-primary"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    borderLeft: '4px solid rgba(255, 107, 0, 0.5)',
                                }}
                            >
                                <h3 className="font-label-caps text-label-caps text-primary mb-2">OPERATIONAL HOURS</h3>
                                <div className="flex justify-between text-body-md py-1">
                                    <span className="text-on-surface-variant">Mon — Fri</span>
                                    <span className="text-on-surface">08:00 - 20:00 IST</span>
                                </div>
                                <div className="flex justify-between text-body-md py-1">
                                    <span className="text-on-surface-variant">Saturday</span>
                                    <span className="text-on-surface">09:00 - 16:00 IST</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Form */}
                        <div className="md:col-span-7">
                            <div
                                className="p-6 md:p-12 rounded-xl shadow-2xl"
                                style={{
                                    background: 'rgba(36, 36, 36, 0.7)',
                                    backdropFilter: 'blur(12px)',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                }}
                            >
                                <div className="mb-6 border-b border-white/5 pb-6">
                                    <h2 className="font-headline-md text-on-surface">Request a Technical Quote</h2>
                                    <p className="text-on-surface-variant font-body-md">
                                        Fill out the project specifications below to receive a feasibility report and cost estimate within 48 hours.
                                    </p>
                                </div>

                                <form
                                    className="space-y-6"
                                    method="POST"
                                    action="https://formsubmit.co/beingexplorer18@gmail.com"
                                >
                                    <input type="hidden" name="_subject" value="New Engineering Quote Request" />
                                    <input type="hidden" name="_template" value="table" />
                                    <input type="hidden" name="_next" value="https://localhost:3001/contact?success=true" />
                                    <input type="hidden" name="_captcha" value="false" />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="font-label-caps text-label-caps text-on-surface-variant">FULL NAME</label>
                                            <input
                                                name="name"
                                                className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                                placeholder="John Doe"
                                                type="text"
                                                required
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="font-label-caps text-label-caps text-on-surface-variant">COMPANY / ORGANIZATION</label>
                                            <input
                                                name="company"
                                                className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                                placeholder="Aerospace Systems Ltd."
                                                type="text"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="font-label-caps text-label-caps text-on-surface-variant">MATERIAL SPECIFICATION</label>
                                            <select
                                                name="material"
                                                className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                            >
                                                <option>Titanium Grade 5</option>
                                                <option>Stainless Steel 316L</option>
                                                <option>Aluminum 7075</option>
                                                <option>Inconel 718</option>
                                                <option>Custom (Specify below)</option>
                                            </select>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="font-label-caps text-label-caps text-on-surface-variant">QUANTITY (UNITS)</label>
                                            <input
                                                name="quantity"
                                                className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                                placeholder="100"
                                                type="number"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="font-label-caps text-label-caps text-on-surface-variant">TECHNICAL REQUIREMENTS &amp; PROJECT SCOPE</label>
                                        <textarea
                                            name="requirements"
                                            className="w-full bg-surface-container-highest border border-outline-variant p-3 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface rounded"
                                            placeholder="Describe tolerances, surface finishes, and specific manufacturing requirements..."
                                            rows={4}
                                        />
                                    </div>

                                    <div className="flex items-center gap-4 p-4 border border-outline-variant rounded-lg bg-surface/40">
                                        <span className="material-symbols-outlined text-primary">upload_file</span>
                                        <div>
                                            <p className="font-body-md text-on-surface">Upload Blueprints / CAD Files</p>
                                            <p className="text-xs text-on-surface-variant uppercase tracking-widest">PDF, DXF, STEP (MAX 25MB)</p>
                                        </div>
                                        <button
                                            className="ml-auto bg-surface-container px-4 py-2 text-label-caps font-label-caps hover:bg-primary/10 transition-colors"
                                            type="button"
                                        >
                                            CHOOSE FILE
                                        </button>
                                    </div>

                                    <button
                                        className="w-full bg-primary-container text-on-primary-container font-headline-md py-4 rounded-lg hover:brightness-110 active:scale-[0.99] transition-all shadow-xl shadow-primary/20"
                                        type="submit"
                                    >
                                        SUBMIT FOR ENGINEERING REVIEW
                                    </button>
                                </form>
                            </div>
                        </div>
                    </section>

                    {/* Map Section */}
                    <section className="mt-6 mb-6">
                        <div
                            className="rounded-xl overflow-hidden relative group"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
                            <div className="h-[450px] relative">
                                <img
                                    className="w-full h-full object-cover opacity-40 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-700"
                                    style={{ filter: 'grayscale(1)' }}
                                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZTdwoLRD3houD0oD81lEHogke9_7rOgx_1M_tCSu6w8h76eOSx5drdTcpa3QDatv5b-RkK6HYeP3T--1HHsEosaVjTEqQIAUMN9ZGTg5nFHdrXvg_2VIDp2M8BKuxzSEdx-N-BbEGkEoiavEzEFrgom_mJvJ6RnpqNRxeBAd7-tZOQh3nA-TzonP34AS67oAhkBvXYLXlsF6R_g666bHli12ZFHR5wqkqjiSeOzHzimoNxufd9zbkAsX_0lvMJ61PCeL_3ru4wOg"
                                />

                                {/* Floating Location Card */}
                                <div
                                    className="absolute bottom-10 left-10 z-20 p-8 rounded-lg max-w-md shadow-2xl"
                                    style={{
                                        background: 'rgba(36, 36, 36, 0.7)',
                                        backdropFilter: 'blur(12px)',
                                        border: '1px solid rgba(255, 255, 255, 0.2)',
                                    }}
                                >
                                    <span className="material-symbols-outlined text-primary text-4xl mb-4">location_on</span>
                                    <h3 className="font-headline-md text-on-surface mb-2">Virar East Facility</h3>
                                    <p className="text-on-surface-variant font-body-md leading-relaxed mb-6">
                                        Plot No. 42, Engineering Cluster Zone, Phase II, Virar East, Palghar District, Maharashtra 401305, India.
                                    </p>
                                    <a className="inline-flex items-center gap-2 text-primary font-label-caps text-label-caps hover:underline" href="#">
                                        GET NAVIGATION DATA <span className="material-symbols-outlined text-sm">open_in_new</span>
                                    </a>
                                </div>
                            </div>

                            <div className="absolute top-10 right-10 z-20 flex flex-col gap-2">
                                <div className="bg-primary px-3 py-1 text-black font-label-caps text-[10px] tracking-tighter">HQ FACILITY</div>
                                <div className="bg-surface-container px-3 py-1 text-white font-label-caps text-[10px] tracking-tighter">SECURE ZONE</div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}

export default function ProcessTimeline() {
    return (
        <section className="py-24 bg-surface-container-lowest overflow-hidden">
            <div className="max-w-4xl mx-auto px-5 md:px-16">
                <div className="text-center mb-16">
                    <span className="font-label-caps text-label-caps text-primary-container uppercase">Operational Workflow</span>
                    <h3 className="font-headline-lg text-headline-lg mt-2">The Engineering Process</h3>
                </div>
                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div
                        className="absolute left-1/2 transform -translate-x-1/2 h-full w-[1px] bg-outline-variant/30 hidden md:block"
                    />

                    {/* Step 1 */}
                    <div className="relative mb-24 flex flex-col md:flex-row items-center justify-between">
                        <div className="md:w-[45%] text-right hidden md:block">
                            <h5 className="font-headline-md text-headline-md text-primary-container">01</h5>
                            <span className="font-label-caps text-label-caps text-on-surface-variant">THE BLUEPRINT</span>
                        </div>
                        <div
                            className="w-12 h-12 flex items-center justify-center z-10 relative bg-background rounded-full"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <span className="material-symbols-outlined text-primary-container">architecture</span>
                        </div>
                        <div
                            className="md:w-[45%] mt-4 md:mt-0 p-6 rounded-lg"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <h5 className="font-headline-md text-headline-md mb-2 block md:hidden">01. Conceptual Design</h5>
                            <h5 className="font-headline-md text-headline-md mb-2 hidden md:block">Conceptual Design</h5>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                                Utilizing high-end CAD/CAM software to simulate and optimize component geometry for maximum performance and durability.
                            </p>
                        </div>
                    </div>

                    {/* Step 2 */}
                    <div className="relative mb-24 flex flex-col md:flex-row items-center justify-between">
                        <div
                            className="md:w-[45%] mt-4 md:mt-0 p-6 rounded-lg md:order-1 order-2"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <h5 className="font-headline-md text-headline-md mb-2 block md:hidden">02. Precision Tooling</h5>
                            <h5 className="font-headline-md text-headline-md mb-2 hidden md:block">Precision Tooling</h5>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                                Crafting custom dies and jigs in our in-house facility to guarantee consistent quality across high-volume production cycles.
                            </p>
                        </div>
                        <div
                            className="w-12 h-12 flex items-center justify-center z-10 relative bg-background rounded-full md:order-2 order-1"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <span className="material-symbols-outlined text-primary-container">build</span>
                        </div>
                        <div className="md:w-[45%] text-left hidden md:block md:order-3">
                            <h5 className="font-headline-md text-headline-md text-primary-container">02</h5>
                            <span className="font-label-caps text-label-caps text-on-surface-variant">THE FABRICATION</span>
                        </div>
                    </div>

                    {/* Step 3 */}
                    <div className="relative flex flex-col md:flex-row items-center justify-between">
                        <div className="md:w-[45%] text-right hidden md:block">
                            <h5 className="font-headline-md text-headline-md text-primary-container">03</h5>
                            <span className="font-label-caps text-label-caps text-on-surface-variant">THE DELIVERY</span>
                        </div>
                        <div
                            className="w-12 h-12 flex items-center justify-center z-10 relative bg-background rounded-full"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <span className="material-symbols-outlined text-primary-container">precision_manufacturing</span>
                        </div>
                        <div
                            className="md:w-[45%] mt-4 md:mt-0 p-6 rounded-lg"
                            style={{
                                background: 'rgba(36, 36, 36, 0.7)',
                                backdropFilter: 'blur(12px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                            }}
                        >
                            <h5 className="font-headline-md text-headline-md mb-2 block md:hidden">03. High-Fidelity Mfg.</h5>
                            <h5 className="font-headline-md text-headline-md mb-2 hidden md:block">High-Fidelity Mfg.</h5>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                                Rigorous execution using 5-axis CNC and specialized forming techniques followed by automated quality assurance protocols.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

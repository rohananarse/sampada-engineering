export default function LegacyCounter() {
    return (
        <section className="bg-surface-container-low border-y border-outline-variant py-12 px-5 md:px-16">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex flex-col gap-1 border-l-2 border-primary-container pl-6">
                    <span className="font-display-lg text-headline-lg text-primary-container">30+</span>
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Years Experience</span>
                </div>
                <div className="flex flex-col gap-1 border-l-2 border-primary-container pl-6">
                    <span className="font-display-lg text-headline-lg text-primary-container">ISO</span>
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">In-House Tool Room</span>
                </div>
                <div className="flex flex-col gap-1 border-l-2 border-primary-container pl-6">
                    <span className="font-display-lg text-headline-lg text-primary-container">450+</span>
                    <span className="font-label-caps text-label-caps text-on-surface-variant uppercase">Custom Engineering Projects</span>
                </div>
            </div>
        </section>
    );
}

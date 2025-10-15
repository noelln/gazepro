// src/app/howItWorks/page.js
export const metadata = {
    title: "How it Works | GazePro",
    description:
        "How GazePro applies neuromarketing and usability testing across our services.",
};

const insights = [
    {
        label: "What Happens:",
        body:
            "Neuromarketing uses tools like eye-tracking, heatmaps, facial recognition, and biometrics to analyze how users respond to different elements on a website (e.g., images, buttons, links, etc.).",
    },
    {
        label: "Purpose:",
        body:
            "This helps us understand how the brain reacts to specific stimuli, revealing what attracts attention, what triggers emotions, and what influences decisions.",
    },
];

const serviceSections = [
    {
        title: "User Experience (UX) Optimization",
        blocks: [
            {
                label: "What Happens:",
                body:
                    "Based on data from usability testing and neuromarketing insights, we fine-tune the entire user experience. This includes design improvements, better navigation, faster load times, and improved accessibility.",
            },
            {
                label: "Purpose:",
                body:
                    "To create a seamless and intuitive experience for the user, ensuring every interaction is smooth and leads to a positive outcome.",
            },
        ],
    },
    {
        title: "Conversion Rate Optimization (CRO)",
        blocks: [
            {
                label: "What Happens:",
                body:
                    "Using insights from testing and neuromarketing, we optimize key elements such as CTAs, forms, and landing pages to make them more persuasive and user-friendly.",
            },
            {
                label: "Purpose:",
                body:
                    "Increase the percentage of visitors who take a desired action — making a purchase, signing up, or clicking a button.",
            },
        ],
    },
    {
        title: "Usability Testing & Analysis",
        blocks: [
            {
                label: "What Happens:",
                body:
                    "Real users interact with your website while we track their behavior. Tasks can include clicking buttons, navigating pages, or completing forms.",
            },
            {
                label: "Purpose:",
                body:
                    "Identify friction points that prevent users from completing tasks smoothly. We surface where users get stuck, frustrated, or confused.",
            },
        ],
    },
];

function OuterPanel({ title, children }) {
    return (
        <section className="mx-auto max-w-6xl px-4">
            <div className="rounded-[26px] bg-[#231B39]/95 ring-1 ring-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.35)] px-4 py-5 md:px-6 md:py-6">
                {/* centered outer-card title */}
                <h3 className="text-center text-white font-extrabold text-lg md:text-xl tracking-tight">
                    {title}
                </h3>

                {/* the inner blocks; spacing is only between blocks */}
                <div className="mt-4 space-y-4">{children}</div>
            </div>
        </section>
    );
}

function InnerBlock({ label, body }) {
    return (
        <div className="rounded-[18px] bg-[#5A45B6] ring-1 ring-white/10 px-5 py-4 md:px-6 md:py-5 text-left">
            <p className="text-white font-semibold text-base md:text-[17px] tracking-[0.01em]">
                {label}
            </p>
            <p className="mt-2 text-white/95 text-[15px] md:text-[16px] leading-7">
                {body}
            </p>
        </div>
    );
}

export default function HowItWorksPage() {
    return (
        <main className="text-white">
            {/* Section heading (H2) */}
            <section className="mx-auto max-w-6xl px-4 pt-24 pb-8 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    How Neuromarketing Works
                </h2>
            </section>

            {/* Insights collection (outer card w/ left-aligned inner content) */}
            <OuterPanel title="Neuromarketing Insights Collection">
                {insights.map((b) => (
                    <InnerBlock key={b.label} label={b.label} body={b.body} />
                ))}
            </OuterPanel>

            {/* Second section heading (also H2) */}
            <section className="mx-auto max-w-6xl px-4 pt-14 pb-6 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                    How Each of Our Services Work
                </h2>
            </section>

            {/* Service panels */}
            <div className="mx-auto max-w-6xl px-4 pb-16 space-y-10">
                {serviceSections.map((s) => (
                    <OuterPanel key={s.title} title={s.title}>
                        {s.blocks.map((b) => (
                            <InnerBlock key={b.label} label={b.label} body={b.body} />
                        ))}
                    </OuterPanel>
                ))}
            </div>
        </main>
    );
}

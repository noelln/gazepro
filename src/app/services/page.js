// src/app/services/page.js
export const metadata = {
    title: "Our Services | GazePro",
    description:
        "UX Optimization, CRO, and Usability Testing powered by neuromarketing insights.",
};

const services = [
    {
        title: "User Experience (UX) Optimization",
        text:
            "Enhancing your website’s design to ensure it’s easy to navigate, intuitive, and engaging, leading to better user satisfaction and interaction.",
    },
    {
        title: "Conversion Rate Optimization (CRO)",
        text:
            "Applying neuromarketing insights to refine your website’s structure and content, improving conversions and turning visitors into customers.",
    },
    {
        title: "Usability Testing & Analysis",
        text:
            "Conducting in-depth usability tests using tools like eye-tracking and heatmaps to identify issues and make data-driven improvements for seamless user interaction.",
    },
];

export default function ServicesPage() {
    return (
        <main className="min-h-screen text-white">
            {/* Title */}
            <section className="mx-auto max-w-6xl px-4 pt-24 pb-8 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold">Services</h1>
            </section>

            {/* Cards */}
            <section className="mx-auto max-w-6xl px-4 pb-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                    {services.map((s) => (
                        <article
                            key={s.title}
                            className="
                rounded-[32px] bg-[#1a1330]/80 ring-1 ring-white/5
                shadow-[0_24px_60px_rgba(0,0,0,0.35)]
                px-6 pt-5 pb-10 text-center
                flex flex-col
              "
                        >
                            <h3 className="text-[20px] md:text-[22px] font-extrabold leading-tight mx-auto max-w-[18ch]">
                                {s.title}
                            </h3>

                            {/* inset panel */}
                            <div
                                className="
                  mt-6 rounded-[26px] bg-[#2B175F]/85 ring-1 ring-white/5
                  px-7 py-10
                  flex flex-col justify-center h-full
                "
                            >
                                <p className="mx-auto max-w-[18ch] md:max-w-[20ch] text-[18px] leading-8 text-white/85 tracking-[0.01em]">
                                    {s.text}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-12 flex justify-center">
                    <a
                        href="/appointment"
                        className="inline-flex items-center justify-center rounded-full bg-violet-600 hover:bg-violet-500 transition px-10 h-11 font-semibold"
                    >
                        Book An Appointment <span className="ml-2">➜</span>
                    </a>
                </div>
            </section>

            {/* Disclaimer band */}
            <section  >
                <div className="mx-auto max-w-5xl px-4 py-12 text-center">
                    <h2 className="text-2xl md:text-3xl font-extrabold mb-4">Disclaimer!</h2>
                    <p className="text-white/85 leading-7">
                        While GazePro strives to provide the best possible solutions for
                        optimizing user <br></br> experience and conversions, the effectiveness of our
                        services may vary depending on <br></br> individual website characteristics,
                        target audience, and external factors. All services are<br></br>  provided
                        based on the data and insights gathered during analysis, with the
                        goal of achieving<br></br>  measurable improvements. Final outcomes are subject
                        to the unique needs and conditions of <br></br> each business.
                    </p>
                </div>
            </section>
        </main>
    );
}

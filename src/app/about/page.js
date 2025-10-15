// src/app/about/page.js
export const metadata = {
    title: "About Us | GazePro",
    description:
        "GazePro helps businesses improve websites using neuromarketing insights and usability testing.",
};

const steps = [
    {
        num: 1,
        title: "Initial Consultation:",
        text:
            "We begin by understanding your business goals and website needs.",
    },
    {
        num: 2,
        title: "User Behavior Analysis:",
        text:
            "Using tools like eye tracking and usability testing, we observe how users interact with your site and identify areas that might confuse or grab their attention.",
    },
    {
        num: 3,
        title: "Optimization:",
        text:
            "Based on the data, we suggest design and layout changes to make key elements (like buttons, forms, and navigation) more intuitive and engaging.",
    },
    {
        num: 4,
        title: "Testing & Refinement:",
        text:
            "We conduct tests to see how users respond to the changes and refine the website for better performance.",
    },
    {
        num: 5,
        title: "Results:",
        text:
            "With our data-driven approach, we help increase user engagement, improve conversions, and create a more seamless experience for your visitors.",
    },
];

export default function AboutPage() {
    return (
        <div className="relative">
            {/* HERO */}
            <section className="mx-auto max-w-6xl px-4 pt-10 pb-14 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold">What is GazePro?</h1>
                <p className="mx-auto mt-6 max-w-3xl text-[17px] leading-relaxed text-white/85">
                    GazePro is a neuromarketing company that helps businesses improve
                    their websites by making them more user-friendly and engaging. We use
                    neuromarketing techniques to analyze how users interact with websites,
                    ensuring that key features like buttons and forms are easy to find and
                    use. Our goal is to enhance user experience, boost engagement, and
                    help businesses create websites that drive better results.
                </p>
            </section>

            {/* How we operate */}
            <section className="mx-auto max-w-5xl px-4 pb-16">
                <h2 className="text-center text-3xl md:text-4xl font-extrabold">
                    How we operate:
                </h2>

                <div className="mt-10 flex flex-col gap-6">
                    {steps.map((s) => (
                        <article
                            key={s.num}
                            className="relative rounded-[28px] bg-[#2A1F4A]/80 border border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.35)] px-6 py-6 md:px-10"
                        >
                            {/* number badge */}
                            <div className="absolute -top-4 left-6 flex h-9 w-9 items-center justify-center rounded-full bg-violet-500 text-white font-semibold">
                                {s.num}
                            </div>

                            {/* centered text */}
                            <h3 className="text-lg md:text-xl font-semibold text-center">{s.title}</h3>
                            <p className="mt-2 text-white/85 leading-relaxed text-center">{s.text}</p>
                        </article>
                    ))}
                </div>
            </section>
        </div>
    );
}

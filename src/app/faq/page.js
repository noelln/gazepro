// src/app/faq/page.js
export const metadata = {
    title: "FAQ | GazePro",
    description: "Frequently Asked Questions about GazePro services",
};

const faqs = [
    {
        q: "What is GazePro?",
        a: "GazePro is a neuromarketing company that helps businesses optimize their websites by improving user experience (UX), increasing conversions, and making websites more intuitive and engaging.",
    },
    {
        q: "How does GazePro improve my website?",
        a: "We use neuromarketing insights and tools like eye-tracking, heatmaps, and usability tests to understand how users interact with your website. Based on this data, we make design improvements to enhance user experience and increase conversions.",
    },
    {
        q: "What is the process for working with GazePro?",
        a: "Our process includes understanding your business goals, analyzing user behavior, identifying pain points, optimizing your website design, and conducting testing to refine the changes. We provide ongoing support and reports to ensure continued improvement.",
    },
    {
        q: "How long does it take to see results?",
        a: "The timeline depends on the scope of the project. Typically, initial results can be seen within a few weeks after implementing design optimizations, with more significant improvements following as testing and refinements continue.",
    },
    {
        q: "Do you offer ongoing support?",
        a: "Yes, we offer ongoing support to monitor and refine your website’s performance. Our team helps you make adjustments based on user behavior data to ensure your website continues to perform at its best.",
    },
    {
        q: "How do I get started with GazePro?",
        a: "To get started, simply contact us through our Contact Us page or email us at contact@gazepro.com. We’ll schedule an initial consultation to discuss your needs and goals.",
    },
    {
        q: "What types of businesses can benefit from GazePro?",
        a: "We work with businesses of all sizes across various industries, including e-commerce, service providers, and tech companies. If your business has a website and aims to improve user experience and conversion rates, GazePro can help.",
    },
    {
        q: "Is neuromarketing only about design?",
        a: "While design plays a significant role, neuromarketing also focuses on understanding user behavior, emotions, and decision-making. We use this knowledge to inform both design and content strategy to better engage users and influence their actions.",
    },
    {
        q: "Can GazePro help with mobile website optimization?",
        a: "Absolutely! We ensure that your website is optimized for mobile devices by making it responsive, easy to navigate, and fast-loading, ensuring a seamless experience across all platforms.",
    },
    {
        q: "What is Conversion Rate Optimization (CRO)?",
        a: "CRO is the practice of improving the percentage of visitors who take a desired action on your website, such as making a purchase or signing up. Through testing, analysis, and design adjustments, we optimize your website to increase conversions.",
    },
];

export default function FAQPage() {
    return (
        <main className="min-h-screen text-white">
            {/* Title */}
            <section className="mx-auto max-w-5xl px-4 pt-24 pb-12 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold">
                    Frequently Asked Questions
                </h2>
            </section>

            {/* FAQ List */}
            <section className="mx-auto max-w-4xl px-6 pb-16 space-y-10">
                {faqs.map((faq, idx) => (
                    <div key={idx}>
                        <h3 className="font-semibold text-lg md:text-xl mb-2">
                            {idx + 1}. {faq.q}
                        </h3>
                        <p className="text-white/85 leading-7">{faq.a}</p>
                    </div>
                ))}
            </section>

            {/* Bottom CTA */}
            <section className="80 py-12">
                <div className="mx-auto max-w-3xl px-6 text-center">
                    <h2 className="text-2xl md:text-3xl font-extrabold mb-4">
                        Still Have Questions?
                    </h2>
                    <p className="text-white/85">
                        If you didn’t find your answer here, feel free to contact us directly
                        at <span className="font-semibold">contact.us@gazepro.com</span>.
                        We’re happy to help!
                    </p>
                </div>
            </section>
        </main>
    );
}

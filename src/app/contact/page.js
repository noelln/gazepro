// src/app/contact/page.js
export const metadata = {
    title: "Contact Us | GazePro",
    description:
        "Get in touch with GazePro via Instagram, LinkedIn, X, or email for general inquiries, support, and sales.",
};

// --- Simple inline SVG icons (pure white like the UI) ---
function InstagramIcon(props) {
    return (
        <svg viewBox="0 0 512 512" {...props}>
            <rect width="512" height="512" rx="112" fill="currentColor" />
            <circle cx="256" cy="256" r="96" fill="none" stroke="#0b0b0b" strokeWidth="40" />
            <circle cx="370" cy="142" r="26" fill="#0b0b0b" />
        </svg>
    );
}

function LinkedInIcon(props) {
    return (
        <svg viewBox="0 0 448 512" {...props}>
            <rect width="448" height="448" y="32" rx="52" fill="currentColor" />
            <rect x="64" y="192" width="64" height="192" fill="#0b0b0b" />
            <circle cx="96" cy="136" r="32" fill="#0b0b0b" />
            <path
                d="M192 192h64v28c12-22 35-36 70-36 56 0 90 33 90 101v99h-64v-91c0-32-17-53-47-53-31 0-49 22-49 53v91h-64V192z"
                fill="#0b0b0b"
            />
        </svg>
    );
}

function XIcon(props) {
    return (
        <svg viewBox="0 0 512 512" {...props}>
            <path
                d="M32 64h72l137 160L368 64h112L321 264l169 184H416L280 328 144 448H32l177-184L32 64z"
                fill="none"
                stroke="currentColor"
                strokeWidth="32"
                strokeLinejoin="round"
            />
        </svg>
    );
}

function EnvelopeIcon(props) {
    return (
        <svg viewBox="0 0 640 512" {...props}>
            <rect x="32" y="96" width="576" height="320" rx="32" fill="none" stroke="currentColor" strokeWidth="28" />
            <path
                d="M64 128l256 176L576 128"
                fill="none"
                stroke="currentColor"
                strokeWidth="28"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export default function ContactPage() {
    return (
        <main className="text-white">
            {/* Top spacing under the navbar */}
            <section className="mx-auto max-w-6xl px-4 pt-24">
                <h1 className="text-center text-4xl md:text-5xl font-extrabold tracking-tight">Contact Us</h1>

                {/* Social row */}
                <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 items-center">
                    {/* IG */}
                    <a
                        href="https://instagram.com/Gazepro.official"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center justify-center"
                        aria-label="Instagram @Gazepro.official"
                    >
                        <InstagramIcon className="w-[180px] h-[180px] md:w-[220px] md:h-[220px] text-white" />
                        <p className="mt-4 text-lg md:text-xl font-medium text-white/95">@Gazepro.official</p>
                    </a>

                    {/* LinkedIn */}
                    <a
                        href="https://linkedin.com/company/gazepro"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center justify-center"
                        aria-label="LinkedIn @GazePro"
                    >
                        <LinkedInIcon className="w-[180px] h-[180px] md:w-[220px] md:h-[220px] text-white" />
                        <p className="mt-4 text-lg md:text-xl font-medium text-white/95">@GazePro</p>
                    </a>

                    {/* X */}
                    <a
                        href="https://x.com/Gazepro_official"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center justify-center"
                        aria-label="X @Gazepro_official"
                    >
                        <XIcon className="w-[180px] h-[180px] md:w-[240px] md:h-[240px] text-white" />
                        <p className="mt-4 text-lg md:text-xl font-medium text-white/95">@Gazepro_official</p>
                    </a>
                </div>
            </section>


            {/* Bottom Section */}
            <section className="flex flex-col items-center justify-center mt-20">
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                    {/* Mail Icon */}
                    <div className="flex justify-center md:justify-start">
                        <EnvelopeIcon className="w-[170px] h-[170px] md:w-[200px] md:h-[200px] text-white" />
                    </div>


                    {/* Contact Info */}
                    {/* Email rows */}
                    <div className="space-y-7">
                        <Row
                            label="For General Inquiries:"
                            value="contact.us@gazepro.com"
                            href="mailto:contact.us@gazepro.com"
                        />
                        <Row
                            label="For Customer Support:"
                            value="support@gazepro.com"
                            href="mailto:support@gazepro.com"
                        />
                        <Row label="For Sales Inquiries:" value="sales@gazepro.com" href="mailto:sales@gazepro.com" />
                    </div>
                </div>
            </section>

        </main>
    );
}

function Row({ label, value, href }) {
    return (
        <div className="grid grid-cols-1 md:grid-cols-[280px_1fr] gap-3 md:gap-6 items-center">
            <p className="font-semibold text-white md:text-lg">{label}</p>
            <a
                href={href}
                className="text-white/95 md:text-lg hover:underline underline-offset-4 transition"
            >
                {value}
            </a>
        </div>
    );
}

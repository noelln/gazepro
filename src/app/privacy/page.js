// src/app/privacy/page.js
export const metadata = {
    title: "Privacy Policy | GazePro",
    description:
        "How GazePro collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
    return (
        <main className="min-h-screen text-white">
            {/* Title */}
            <section className="mx-auto max-w-4xl px-6 pt-24 pb-6 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold">Privacy Policy</h2>
            </section>



            {/* Body */}
            <section className="mx-auto max-w-3xl px-6 py-8 space-y-8">
                <p className="text-sm md:text-base text-white/90">
                    <span className="font-semibold">Effective Date:</span> 21/Sep/2025
                </p>

                <p className="text-white/85 leading-7">
                    At GazePro, we are committed to protecting and respecting your
                    privacy. This Privacy Policy explains how we collect, use, and share
                    your personal information when you visit our website or use our
                    services.
                </p>

                {/* 1 */}
                <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">
                        1. Information We Collect
                    </h3>
                    <p className="text-white/85 leading-7">
                        We may collect the following types of personal information when you
                        interact with our website:
                    </p>
                    <ul className="list-disc pl-6 mt-3 space-y-2 text-white/85 leading-7">
                        <li>
                            <span className="font-medium">
                                Personal Identification Information:
                            </span>{" "}
                            Name, email address, phone number, etc.
                        </li>
                        <li>
                            <span className="font-medium">Usage Data:</span> Information about
                            how you use our website, including pages visited and actions
                            taken.
                        </li>
                        <li>
                            <span className="font-medium">
                                Cookies and Tracking Technologies:
                            </span>{" "}
                            We use cookies and other tracking technologies to enhance your
                            experience and gather information about your browsing activity.
                        </li>
                    </ul>
                </div>

                {/* 2 */}
                <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">
                        2. How We Use Your Information
                    </h3>
                    <p className="text-white/85 leading-7">
                        We use the information we collect in the following ways:
                    </p>
                    <ul className="list-disc pl-6 mt-3 space-y-2 text-white/85 leading-7">
                        <li>To provide and improve our services.</li>
                        <li>
                            To communicate with you, respond to inquiries, and provide
                            customer support.
                        </li>
                        <li>To personalize your experience on our website.</li>
                        <li>
                            To send marketing communications (only if you have opted-in to
                            receive them).
                        </li>
                        <li>To comply with legal obligations or protect our legal rights.</li>
                    </ul>
                </div>

                {/* 3 */}
                <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">
                        3. How We Protect Your Information
                    </h3>
                    <p className="text-white/85 leading-7">
                        At GazePro, your privacy and security are our top priority. Here’s
                        how we keep your data safe:
                    </p>
                    <ul className="list-disc pl-6 mt-3 space-y-2 text-white/85 leading-7">
                        <li>
                            <span className="font-medium">End-to-End Encryption:</span> We use
                            strong encryption to protect your personal information whenever
                            you send it to us through our website, ensuring it stays private
                            and secure.
                        </li>
                        <li>
                            <span className="font-medium">Session Encryption:</span> Your
                            interactions on our site are encrypted during your visit,
                            preventing anyone from accessing your data while you browse.
                        </li>
                        <li>
                            <span className="font-medium">Cookie Encryption:</span> The
                            cookies we use to improve your experience are securely encrypted,
                            so your information is always protected.
                        </li>
                        <li>
                            <span className="font-medium">Secure Data Storage:</span> We store
                            your personal information on safe, protected servers with limited
                            access, ensuring only authorized personnel can view it.
                        </li>
                        <li>
                            <span className="font-medium">Regular Security Checks:</span> We
                            regularly check and update our security measures to make sure your
                            data remains safe.
                        </li>
                    </ul>
                </div>

                {/* 4 */}
                <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">
                        4. Sharing Your Information
                    </h3>
                    <p className="text-white/85 leading-7">
                        We do not sell, trade, or rent your personal information to third
                        parties. We may share your information in the following situations:
                    </p>
                    <ul className="list-disc pl-6 mt-3 space-y-2 text-white/85 leading-7">
                        <li>
                            With trusted third-party service providers who help us operate our
                            website and provide our services.
                        </li>
                        <li>
                            In response to legal requests, such as subpoenas or court orders,
                            if required by law.
                        </li>
                        <li>
                            To protect our rights, safety, or property, or the rights, safety,
                            or property of others.
                        </li>
                    </ul>
                </div>

                {/* 5 */}
                <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">
                        5. Cookies and Tracking Technologies
                    </h3>
                    <p className="text-white/85 leading-7">
                        We use cookies and similar tracking technologies to collect data
                        about your usage of our website. You can control cookies through
                        your browser settings, but disabling cookies may impact your
                        experience on our site.
                    </p>
                </div>

                {/* 6 */}
                <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">
                        6. Your Choices
                    </h3>
                    <ul className="list-disc pl-6 space-y-2 text-white/85 leading-7">
                        <li>
                            <span className="font-medium">
                                Opt-out of Marketing Communications:
                            </span>{" "}
                            You can opt-out of receiving marketing emails from us at any time
                            by following the unsubscribe link in the emails or contacting us
                            directly at contact@gazepro.com.
                        </li>
                        <li>
                            <span className="font-medium">
                                Access and Correct Your Information:
                            </span>{" "}
                            You may request access to the personal information we hold about
                            you or request corrections by contacting us at
                            contact.us@gazepro.com.
                        </li>
                    </ul>
                </div>

                {/* 7 */}
                <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">
                        7. Third-Party Links
                    </h3>
                    <p className="text-white/85 leading-7">
                        Our website may contain links to third-party websites that are not
                        controlled by us. We are not responsible for the privacy practices
                        of these external sites, and we encourage you to review their
                        privacy policies before submitting any personal data.
                    </p>
                </div>

                {/* 8 */}
                <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">
                        8. Changes to This Privacy Policy
                    </h3>
                    <p className="text-white/85 leading-7">
                        We may update this Privacy Policy from time to time. Any changes
                        will be posted on this page with an updated “Effective Date.” Please
                        review this policy periodically to stay informed about how we are
                        protecting your information.
                    </p>
                </div>

                {/* 9 */}
                <div>
                    <h3 className="font-semibold text-lg md:text-xl mb-2">9. Contact Us</h3>
                    <p className="text-white/85 leading-7">
                        If you have any questions or concerns about this Privacy Policy or
                        how we handle your personal information, please contact us at:
                    </p>
                    <ul className="list-disc pl-6 mt-3 text-white/85 leading-7">
                        <li>
                            <span className="font-medium">Email:</span>{" "}
                            contact.us@gazepro.com
                        </li>
                    </ul>
                </div>
            </section>
        </main>
    );
}

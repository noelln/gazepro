// src/components/Footer.js
export default function Footer() {
    return (
        <footer className="mt-20">
            <div className="mx-auto max-w-6xl px-6 py-8 flex items-center justify-between">
                {/* left links */}
                <div className="flex gap-6 text-sm text-white/85">
                    <a href="/contact" className="hover:text-white">Contact Us</a>
                    <a href="/faq" className="hover:text-white">FAQ</a>
                    <a href="/privacy" className="hover:text-white">Privacy Policy</a>
                </div>

                {/* socials */}
                <div className="flex items-center gap-6 text-white/85">
                    <a aria-label="LinkedIn" href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V23h-4V8zm7 0h3.8v2.05h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V23h-4v-6.7c0-1.6-.03-3.65-2.22-3.65-2.22 0-2.56 1.73-2.56 3.53V23h-4V8z" /></svg>
                    </a>
                    <a aria-label="Instagram" href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.3 2.3.5.6.2 1 .5 1.5 1 .4.4.8.9 1 1.5.2.5.4 1.1.5 2.3.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.3 1.8-.5 2.3-.2.6-.5 1-1 1.5-.4.4-.9.8-1.5 1-.5.2-1.1.4-2.3.5-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.3-2.3-.5-.6-.2-1-.5-1.5-1-.4-.4-.8-.9-1-1.5-.2-.5-.4-1.1-.5-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.3-1.8.5-2.3.2-.6.5-1 1-1.5.4-.4.9-.8 1.5-1 .5-.2 1.1-.4 2.3-.5C8.4 2.2 8.8 2.2 12 2.2m0 5.1a4.7 4.7 0 1 1 0 9.4 4.7 4.7 0 0 1 0-9.4z" /></svg>
                    </a>
                    <a aria-label="X" href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-white">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2H21l-6.64 7.59L22 22h-6.828l-4.46-5.77L4.5 22H2l7.32-8.37L2 2h6.828l4.2 5.6L18.244 2Zm-1.198 18h1.82L8.03 4H6.21l10.836 16Z" /></svg>
                    </a>
                </div>
            </div>
        </footer>
    );
}

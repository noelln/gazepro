// src/components/NavBar.js
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const LINKS = [
    { href: "/login", label: "Log In" },
    { href: "/", label: "Home" },
    { href: "/about", label: "About Us" },
    { href: "/services", label: "Our Services" },
    { href: "/howItWorks", label: "How it Works" },
];

function NavItem({ href, label, currentPath, onClick }) {
    const isActive =
        href === "/"
            ? currentPath === "/"
            : currentPath === href || currentPath.startsWith(href + "/");

    return (
        <Link
            href={href}
            onClick={onClick}
            aria-current={isActive ? "page" : undefined}
            className={[
                "transition-colors",
                "hover:text-white",
                isActive ? "text-white font-semibold" : "text-white/90",
            ].join(" ")}
        >
            {label}
        </Link>
    );
}

export default function NavBar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    // Close mobile menu on back/forward/hash changes
    useEffect(() => {
        const close = () => setOpen(false);
        window.addEventListener("hashchange", close);
        window.addEventListener("popstate", close);
        return () => {
            window.removeEventListener("hashchange", close);
            window.removeEventListener("popstate", close);
        };
    }, []);

    return (
        <header
            className="
        fixed top-0 left-0 right-0 z-50 h-14
        bg-gradient-to-b from-white/10 to-transparent
        supports-[backdrop-filter]:backdrop-blur-md
      "
        >
            {/* DESKTOP */}
            <nav className="hidden md:flex mx-auto max-w-6xl h-full px-4 relative items-center justify-center">
                <div className="flex items-center gap-8 text-md">
                    <NavItem href="/login" label="Log In" currentPath={pathname} />
                    <NavItem href="/" label="Home" currentPath={pathname} />
                    <NavItem href="/about" label="About Us" currentPath={pathname} />

                    {/* Center logo */}
                    {/* Center logo */}
                    <div className="flex items-center">
                        <Image
                            src="/logo.png"
                            alt="GazePro Logo"
                            width={130}   // slightly larger
                            height={28}
                            priority
                        />
                    </div>


                    <NavItem href="/services" label="Our Services" currentPath={pathname} />
                    <NavItem href="/howItWorks" label="How it Works" currentPath={pathname} />
                </div>
            </nav>

            {/* MOBILE BAR */}
            <nav className="md:hidden mx-auto max-w-6xl h-full px-4 flex items-center justify-between">
                <div className="w-8" />

                <div className="flex items-center">
                    <Image src="/logo.png" alt="GazePro Logo" width={100} height={32} priority />
                </div>

                <button
                    aria-label="Open menu"
                    onClick={() => setOpen((v) => !v)}
                    className="w-8 h-8 grid place-items-center rounded-md active:scale-95 transition text-white"
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                        {open ? (
                            <path d="M18.3 5.7 12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7 4.3 4.3l6.3 6.3L16.9 4.3z" />
                        ) : (
                            <path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
                        )}
                    </svg>
                </button>
            </nav>


            {/* MOBILE MENU */}
            <div
                className={`
          md:hidden overflow-hidden transition-[max-height,opacity]
          ${open ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}
        `}
            >
                <div className="mx-auto max-w-6xl px-4 pb-4">
                    <div className="mt-1 rounded-2xl bg-black border border-white/10">
                        <ul className="py-2 text-[15px]">
                            {LINKS.map((item) => (
                                <li key={item.href}>
                                    <NavItem
                                        href={item.href}
                                        label={item.label}
                                        currentPath={pathname}
                                        onClick={() => setOpen(false)}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </header>
    );
}

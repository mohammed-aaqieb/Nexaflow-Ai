"use client";

import Link from "next/link";
import { ArrowRight, Hexagon , Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
    { name: "Features", href: "#features" },
    { name: "Solutions", href: "#solutions" },
    { name: "Pricing", href: "#pricing" },
    { name: "FAQ", href: "#faq" },
];

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

useEffect(() => {
  const onScroll = () => {
    setScrolled(window.scrollY > 20);
  };

  window.addEventListener("scroll", onScroll);

  return () => window.removeEventListener("scroll", onScroll);
}, []);
    return (
        <header className="fixed inset-x-0 top-2 z-50 px-3">
<div
  className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 sm:px-6 ${
    scrolled
      ? "border-slate-200 bg-white/95 shadow-xl backdrop-blur-2xl"
      : "border-white/60 bg-white/70 backdrop-blur-xl"
  }`}
>                {/* Logo */}
                <Link href="/" className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg">
                        <Hexagon size={20} />
                    </div>

                    <span className="text-xl font-bold tracking-tight text-slate-900">
                        NexaFlow
                    </span>
                </Link>

                {/* Navigation */}
                <nav className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="group relative text-sm font-medium text-muted transition-colors duration-300 hover:text-foreground"
                        >
                            {link.name}

                            <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-primary transition-all duration-300 group-hover:w-full" />
                        </Link>
                    ))}
                </nav>

                {/* CTA */}
                <Link
                    href="#"
                    className="hidden md:flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-xl"
                >
                    Start Free
                    <ArrowRight size={18} />
                </Link>
                <button
                    onClick={() => setOpen(!open)}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-white md:hidden"
                >
                    {open ? <X size={20} /> : <Menu size={20} />}
                </button>
            </div>
            {open && (
                <div className="mt-3 rounded-2xl border border-border bg-white p-4 shadow-xl md:hidden">
                    <nav className="flex flex-col gap-2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setOpen(false)}
                                className="rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-slate-100"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <Link
                            href="#"
                            className="mt-3 flex items-center justify-center rounded-xl bg-primary px-4 py-3 font-semibold text-white"
                        >
                            Start Free
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
}
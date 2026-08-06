"use client";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import {
    FaGithub,
    FaLinkedin,
    FaXTwitter,
} from "react-icons/fa6";

const productLinks = [
    "Features",
    "Pricing",
    "Integrations",
    "Roadmap",
];

const companyLinks = [
    "About",
    "Blog",
    "Careers",
    "Contact",
];

const resourceLinks = [
    "Documentation",
    "Help Center",
    "Privacy",
    "Terms",
];

export default function Footer() {
    return (
        <footer id="faq" className="border-t border-slate-200 bg-white">
            <div className="mx-auto max-w-7xl px-6 py-20">
                <div className="grid gap-14 lg:grid-cols-12">
                    {/* Brand */}
                    <div className="lg:col-span-5">
                        <Link
                            href="/"
                            className="text-3xl font-bold tracking-tight text-slate-900"
                        >
                            NexaFlow
                        </Link>

                        <p className="mt-6 max-w-md text-slate-600 leading-8">
                            Intelligent workflow automation designed for modern teams.
                            Build faster, collaborate smarter, and automate repetitive
                            work with a beautifully crafted experience.
                        </p>

                        <div className="mt-8 flex gap-4">
                            {[
                                FaGithub,
                                FaLinkedin,
                                FaXTwitter,
                            ].map((Icon, index) => (
                                <a
                                    key={index}
                                    href="#"
                                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600"
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links */}
                    <div className="lg:col-span-7 grid gap-10 sm:grid-cols-3">
                        <FooterColumn title="Product" links={productLinks} />
                        <FooterColumn title="Company" links={companyLinks} />
                        <FooterColumn title="Resources" links={resourceLinks} />
                    </div>
                </div>

                <div className="mt-16 flex flex-col gap-4 border-t border-slate-200 pt-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
                    <p>
                        © {new Date().getFullYear()} NexaFlow. All rights reserved.
                    </p>

                    <div className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2">
                        <span>Built with</span>
                        <span className="font-medium text-slate-900">
                            Next.js + Tailwind CSS
                        </span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

type FooterColumnProps = {
    title: string;
    links: string[];
};

function FooterColumn({
    title,
    links,
}: FooterColumnProps) {
    return (
        <div>
            <h3 className="text-lg font-semibold text-slate-900">
                {title}
            </h3>

            <ul className="mt-6 space-y-4">
                {links.map((link) => (
                    <li key={link}>
                        <a
                            href="#"
                            className="group inline-flex items-center gap-1 text-slate-600 transition hover:text-slate-900"
                        >
                            {link}

                            <ArrowUpRight
                                size={14}
                                className="opacity-0 transition group-hover:opacity-100"
                            />
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
}
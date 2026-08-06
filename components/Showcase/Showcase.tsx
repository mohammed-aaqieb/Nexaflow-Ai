"use client";

import { motion } from "framer-motion";
import ShowcaseItem from "./ShowcaseItem";
import { showcaseData } from "./showcaseData";

export default function Showcase() {
    return (
        <section id="solutions"  className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/40 to-white py-40">
            <div className="noise" />
            <div className="absolute -left-52 top-20 h-[550px] w-[550px] rounded-full bg-blue-200/20 blur-[140px]" />

            <div className="absolute right-[-180px] top-1/3 h-[600px] w-[600px] rounded-full bg-cyan-200/20 blur-[160px]" />

            <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-100/20 blur-[120px]" />
            <div className="relative mx-auto max-w-7xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <span className="inline-flex items-center rounded-full border border-blue-200/60 bg-white/80 px-5 py-2 text-sm font-medium text-blue-600 shadow-sm backdrop-blur-md">
                        Product Experience
                    </span>

                    <h2 className="mt-6 text-4xl font-bold leading-tight tracking-tight text-slate-900 md:text-6xl">
                        Designed for the Way You Work
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl text-xl leading-8 text-slate-600">
                        Every interaction is crafted to make complex workflows feel simple,
                        fast, and intuitive.
                    </p>
                </motion.div>

                <div className="mt-24 space-y-44">
                    {showcaseData.map((item, index) => (
                        <ShowcaseItem
                            key={item.title}
                            {...item}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import FAQItem from "./FAQItem";
import { faqData } from "./faqData";

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-32"
    >
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-blue-100/30 blur-3xl" />
      <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-cyan-100/30 blur-3xl" />

      <div className="relative mx-auto max-w-5xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
            FAQ
          </span>

          <h2 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Everything you need to know before getting started with NexaFlow.
          </p>
        </motion.div>

        <div className="mt-16 space-y-5">
          {faqData.map((item, index) => (
            <FAQItem
              key={item.question}
              {...item}
              open={open === index}
              onClick={() => setOpen(open === index ? -1 : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
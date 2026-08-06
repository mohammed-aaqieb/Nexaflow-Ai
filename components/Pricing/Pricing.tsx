"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import PricingCard from "./PricingCard";
import { pricingPlans } from "./pricingData";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="py-28">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <span className="rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-600">
            Pricing
          </span>

          <h2 className="mt-6 text-4xl font-bold md:text-5xl">
            Simple pricing.
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-lg text-slate-600">
            Choose a plan that grows with your business.
          </p>

          {/* Toggle */}

          <div className="mt-10 flex justify-center">
            <div className="flex rounded-full bg-slate-100 p-1">
              <button
                onClick={() => setYearly(false)}
                className={`rounded-full px-5 py-2 transition ${
                  !yearly
                    ? "bg-white shadow text-slate-900"
                    : "text-slate-500"
                }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setYearly(true)}
                className={`rounded-full px-5 py-2 transition ${
                  yearly
                    ? "bg-white shadow text-slate-900"
                    : "text-slate-500"
                }`}
              >
                Yearly
                <span className="ml-2 rounded-full bg-blue-100 px-2 py-1 text-xs text-blue-600">
                  Save 20%
                </span>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.name}
              plan={plan}
              yearly={yearly}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
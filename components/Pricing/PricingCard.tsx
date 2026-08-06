"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { PricingPlan } from "./pricingData";

type Props = {
  plan: PricingPlan;
  yearly: boolean;
};

export default function PricingCard({
  plan,
  yearly,
}: Props) {
  const price =
    yearly ? plan.yearly : plan.monthly;

  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.02,
      }}
      className={`relative overflow-hidden rounded-[32px] border bg-white p-6 transition-all duration-300 ${
        plan.popular
          ? "border-blue-500 shadow-2xl"
          : "border-slate-200 hover:border-blue-200"
      }`}
    >
      {plan.popular && (
        <div className="absolute right-5 top-5 rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
          Most Popular
        </div>
      )}

      <h3 className="text-2xl font-bold">
        {plan.name}
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        {plan.description}
      </p>

      <div className="mt-6">
        {price !== null ? (
          <motion.div
            key={price}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-end"
          >
            <span className="text-5xl font-bold">
              ${price}
            </span>

            <span className="mb-1 ml-2 text-slate-500">
              /mo
            </span>
          </motion.div>
        ) : (
          <div className="text-5xl font-bold">
            Custom
          </div>
        )}
      </div>

      <div className="mt-6 space-y-3">
        {plan.features.map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-3"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-100">
              <Check
                size={14}
                className="text-blue-600"
              />
            </div>

            <span className="text-sm">
              {feature}
            </span>
          </div>
        ))}
      </div>

      <button
        className={`mt-8 w-full rounded-xl py-3 font-semibold transition ${
          plan.popular
            ? "bg-blue-600 text-white hover:bg-blue-700"
            : "border border-slate-200 hover:bg-slate-50"
        }`}
      >
        {price === null ? "Contact Sales" : "Get Started"}
      </button>
    </motion.div>
  );
}
"use client";

import { BrainCircuit, ShieldCheck, Workflow } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  {
    icon: BrainCircuit,
    title: "AI Powered",
    description: "Intelligent workflow assistance",
  },
  {
    icon: Workflow,
    title: "Automation",
    description: "Connect and simplify processes",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Ready",
    description: "Built with security in mind",
  },
];

export default function HeroHighlights() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="mt-16 grid gap-4 rounded-3xl border border-border bg-white/70 p-4 shadow-lg backdrop-blur-xl md:grid-cols-3"
    >
      {items.map(({ icon: Icon, title, description }) => (
        <div
          key={title}
          className="group flex items-start gap-4 rounded-2xl p-4 transition-all duration-300 hover:bg-white"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-primary transition-transform duration-300 group-hover:scale-110">
            <Icon size={22} />
          </div>

          <div>
            <h3 className="font-semibold text-foreground">
              {title}
            </h3>

            <p className="mt-1 text-sm text-muted">
              {description}
            </p>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";

import WorkflowWidget from "./widgets/WorkflowWidget";
import TemplatesWidget from "./widgets/TemplatesWidget";
import TeamWidget from "./widgets/TeamWidget";

type Props = {
  title: string;
  description: string;
  bullets: readonly string[];
  widget: "workflow" | "templates" | "team";
  reverse: boolean;
  index: number;
};

export default function ShowcaseItem({
  title,
  description,
  bullets,
  widget,
  reverse,
  index,
}: Props) {
  const Widget = {
  workflow: WorkflowWidget,
  templates: TemplatesWidget,
  team: TeamWidget,
}[widget];

  return (
    <div
      className={`grid items-center gap-16 lg:grid-cols-2 ${
        reverse ? "lg:[&>*:first-child]:order-2" : ""
      }`}
    >
      {/* Text */}
      <motion.div
        initial={{
          opacity: 0,
          x: reverse ? 60 : -60,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.7,
          delay: index * 0.1,
        }}
      >
        <h3 className="text-4xl font-bold tracking-tight text-slate-900">
          {title}
        </h3>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          {description}
        </p>

        <div className="mt-8 space-y-4">
          {bullets.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <Check size={16} />
              </div>

              <span className="text-slate-700">
                {item}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Widget */}
      <motion.div
        initial={{
          opacity: 0,
          x: reverse ? -60 : 60,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 0.7,
          delay: 0.2,
        }}
      >
        <div className="rounded-[32px] border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-8 shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl">
          <Widget />
        </div>
      </motion.div>
    </div>
  );
}
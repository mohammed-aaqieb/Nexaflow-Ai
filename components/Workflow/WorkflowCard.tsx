"use client";

import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

type Props = {
  icon: LucideIcon;
  title: string;
  description: string;
  index: number;
};

export default function WorkflowCard({
  icon: Icon,
  title,
  description,
  index,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        delay: index * 0.15,
        duration: 0.6,
      }}
      whileHover={{
        y: -8,
      }}
      className="group relative rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition-all duration-500 hover:border-blue-200 hover:shadow-xl"
    >
      {/* Timeline Dot */}
      <div className="absolute -top-4 left-1/2 hidden h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-blue-600 lg:flex">
        <div className="h-2 w-2 rounded-full bg-white" />
      </div>

      {/* Icon */}
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
        <Icon size={30} />
      </div>

      <h3 className="mt-8 text-2xl font-semibold text-slate-900">
        {title}
      </h3>

      <p className="mt-4 leading-7 text-slate-600">
        {description}
      </p>
    </motion.div>
  );
}
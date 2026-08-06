"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type Props = {
  title: string;
  subtitle: string;
  children: ReactNode;
};

export default function WidgetFrame({
  title,
  subtitle,
  children,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.015,
      }}
      transition={{ duration: 0.25 }}
      className="group relative overflow-hidden rounded-[32px] border border-white/70 bg-white/80 backdrop-blur-xl shadow-[0_30px_80px_rgba(15,23,42,.10)]"
    >
      {/* Hover Glow */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-br
          from-blue-500/5
          via-transparent
          to-cyan-400/5
          opacity-0
          transition-opacity
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Header */}
      <div className="relative flex items-center justify-between border-b border-slate-200 px-6 py-5">
        <div>
          <p className="text-sm text-slate-500">{subtitle}</p>

          <h4 className="mt-1 text-lg font-semibold text-slate-900">
            {title}
          </h4>
        </div>

        <div className="flex gap-2">
          <div className="h-3 w-3 rounded-full bg-red-400" />
          <div className="h-3 w-3 rounded-full bg-yellow-400" />
          <div className="h-3 w-3 rounded-full bg-green-400" />
        </div>
      </div>

      {/* Content */}
      <div className="relative p-6">
        {children}
      </div>
    </motion.div>
  );
}
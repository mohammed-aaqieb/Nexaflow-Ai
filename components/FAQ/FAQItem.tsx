"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

type Props = {
  question: string;
  answer: string;
  open: boolean;
  onClick: () => void;
};

export default function FAQItem({
  question,
  answer,
  open,
  onClick,
}: Props) {
  return (
    <motion.div
      layout
      transition={{ duration: 0.25 }}
      className={`overflow-hidden rounded-3xl border transition-all duration-300 ${
        open
          ? "border-blue-200 bg-white shadow-xl"
          : "border-slate-200 bg-white hover:border-slate-300 hover:shadow-md"
      }`}
    >
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between px-8 py-6 text-left"
      >
        <h3 className="text-lg font-semibold text-slate-900">
          {question}
        </h3>

        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className={`flex h-10 w-10 items-center justify-center rounded-full transition ${
            open
              ? "bg-blue-600 text-white"
              : "bg-slate-100 text-slate-500"
          }`}
        >
          <Plus size={18} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="px-8 pb-7">
              <p className="max-w-3xl leading-8 text-slate-600">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
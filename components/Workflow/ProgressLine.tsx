"use client";

import { motion } from "framer-motion";

export default function ProgressLine() {
  return (
    <div className="absolute left-0 right-0 top-5 hidden md:block">
      {/* Background Line */}
      <div className="mx-auto h-[2px] w-[75%] bg-slate-200 rounded-full overflow-hidden">
        <motion.div
          animate={{
            x: ["-100%", "100%"],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "linear",
          }}
          className="h-full w-1/4 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500"
        />
      </div>
    </div>
  );
}
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play, Star } from "lucide-react";


export default function HeroContent() {
  return (
    <div className="text-center">
      

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15, duration: 0.6 }}
        className="mt-8 text-5xl font-extrabold leading-[0.95] tracking-tight text-foreground md:text-7xl lg:text-8xl"
      >
        Automate Work.
        <br />
        <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
          Amplify Results.
        </span>
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted md:text-xl"
      >
        Streamline repetitive tasks, simplify collaboration, and help your team
        move faster with an intuitive AI-powered workflow platform.
      </motion.p>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.45, duration: 0.6 }}
        className="mt-10 flex flex-wrap justify-center gap-4"
      >
        <Link
          href="#"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
        >
          Start Free
          <ArrowRight size={18} />
        </Link>

        <Link
          href="#"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-7 py-4 font-semibold text-foreground transition-all duration-300 hover:bg-surface-hover"
        >
          <Play size={18} />
          View Live Demo
        </Link>
      </motion.div>
      
        
      {/* Rating */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.65 }}
        className="mt-12 flex flex-wrap items-center justify-center gap-3"
      >
        <div className="flex text-amber-500">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star key={index} size={18} fill="currentColor" />
          ))}
        </div>

        <p className="text-sm text-muted">
          <span className="font-semibold text-foreground">4.9/5</span> from
          10,000+ growing teams
        </p>
      </motion.div>

    </div>
  );
}
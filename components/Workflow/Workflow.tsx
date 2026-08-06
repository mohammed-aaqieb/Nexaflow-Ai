"use client";

import {
  Brain,
  ChartNoAxesCombined,
  Lightbulb,
  Workflow as WorkflowIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import WorkflowCard from "./WorkflowCard";

const steps = [
  {
    icon: Lightbulb,
    title: "Start",
    description: "Create a workflow in seconds using a simple visual builder.",
  },
  {
    icon: Brain,
    title: "AI Analysis",
    description: "AI understands your process and suggests smart automation.",
  },
  {
    icon: WorkflowIcon,
    title: "Automate",
    description: "Connect tools and automate repetitive tasks effortlessly.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Results",
    description: "Track productivity with real-time insights and analytics.",
  },
];

export default function Workflow() {
  return (
    <section id="features" className="bg-white py-32">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mx-auto max-w-3xl text-center"
        >
          <h2 className="text-5xl font-bold tracking-tight text-slate-900">
            How NexaFlow Works
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Transform repetitive work into intelligent automation in four simple
            steps.
          </p>
        </motion.div>

        <div className="relative mt-24">
          {/* Connection line */}
          <div className="absolute left-0 top-10 hidden h-0.5 w-full bg-slate-200 lg:block" />
          

          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((step, index) => (
              <WorkflowCard
                key={step.title}
                {...step}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Mail,
  CalendarCheck,
  Zap,
} from "lucide-react";

import WidgetFrame from "./WidgetFrame";

const steps = [
  {
    icon: Zap,
    label: "New Lead",
    status: "Trigger",
  },
  {
    icon: Brain,
    label: "AI Qualification",
    status: "Processing",
  },
  {
    icon: Mail,
    label: "Send Email",
    status: "Action",
  },
  {
    icon: CalendarCheck,
    label: "Schedule Meeting",
    status: "Complete",
  },
];

export default function WorkflowWidget() {
  return (
    <WidgetFrame
      title="Workflow Builder"
      subtitle="Automation"
    >
      <div className="relative space-y-6">

        {/* Animated Line */}
        <div className="absolute left-6 top-8 h-[calc(100%-80px)] w-[2px] overflow-hidden bg-slate-200">
          <motion.div
            animate={{
              y: ["-100%", "100%"],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
            }}
            className="h-1/2 w-full bg-blue-500"
          />
        </div>


        {steps.map((step, index) => {
          const Icon = step.icon;

          return (
            <motion.div
              key={step.label}
              initial={{
                opacity: 0,
                x: -20,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: index * 0.15,
              }}
              className="relative flex items-center gap-4"
            >

              {/* Icon */}
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 0 rgba(37,99,235,0)",
                    "0 0 25px rgba(37,99,235,.35)",
                    "0 0 0 rgba(37,99,235,0)",
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * .4,
                }}
                className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white"
              >
                <Icon size={21}/>
              </motion.div>


              {/* Content */}
              <div className="flex flex-1 items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">

                <div>
                  <p className="font-semibold text-slate-900">
                    {step.label}
                  </p>

                  <p className="text-sm text-slate-500">
                    {step.status}
                  </p>
                </div>


                <motion.span
                  animate={{
                    opacity:[.4,1,.4]
                  }}
                  transition={{
                    duration:1.5,
                    repeat:Infinity,
                  }}
                  className="h-3 w-3 rounded-full bg-emerald-500"
                />

              </div>

            </motion.div>
          );
        })}


        <motion.button
          whileHover={{
            scale:1.03,
          }}
          whileTap={{
            scale:.97,
          }}
          className="mt-4 w-full rounded-2xl bg-blue-600 py-4 font-semibold text-white shadow-lg shadow-blue-500/20"
        >
          Run Workflow
        </motion.button>

      </div>
    </WidgetFrame>
  );
}
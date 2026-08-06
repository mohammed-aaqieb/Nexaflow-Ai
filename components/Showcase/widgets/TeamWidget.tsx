"use client";

import { motion } from "framer-motion";
import WidgetFrame from "./WidgetFrame";

const members = [
  {
    name: "Emma",
    role: "Design Lead",
  },
  {
    name: "Alex",
    role: "Frontend",
  },
  {
    name: "Sarah",
    role: "QA Engineer",
  },
];

export default function TeamWidget() {
  return (
    <WidgetFrame
      title="Team Workspace"
      subtitle="Collaboration"
    >
      <div className="space-y-4">
        {members.map((member, index) => (
          <motion.div
            key={member.name}
            whileHover={{
              x: 6,
            }}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-4"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-600 font-semibold text-white">
                {member.name.charAt(0)}
              </div>

              <div>
                <p className="font-medium text-slate-900">
                  {member.name}
                </p>

                <p className="text-sm text-slate-500">
                  {member.role}
                </p>
              </div>
            </div>

            <motion.div
              animate={{
                opacity: [0.3, 1, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: index * 0.25,
              }}
              className="h-3 w-3 rounded-full bg-emerald-500"
            />
          </motion.div>
        ))}

        <p className="pt-2 text-sm text-slate-500">
          14 Members Active
        </p>
      </div>
    </WidgetFrame>
  );
}
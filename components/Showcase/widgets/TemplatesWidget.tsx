"use client";

import { motion } from "framer-motion";
import {
  Zap,
  Mail,
  MessageSquare,
  Calendar,
} from "lucide-react";

import WidgetFrame from "./WidgetFrame";

const templates = [
  {
    title: "Lead Qualification",
    icon: Zap,
    status: "Ready",
  },
  {
    title: "Weekly Report",
    icon: Mail,
    status: "Running",
  },
  {
    title: "Slack Notification",
    icon: MessageSquare,
    status: "Ready",
  },
  {
    title: "Meeting Reminder",
    icon: Calendar,
    status: "Ready",
  },
];

export default function TemplatesWidget() {
  return (
    <WidgetFrame
      title="Automation Library"
      subtitle="Templates"
    >

      <div className="space-y-4">

        {templates.map((item, index) => {
          const Icon = item.icon;

          return (
            <motion.div
              key={item.title}
              whileHover={{
                x: 6,
              }}
              initial={{
                opacity:0,
                y:20,
              }}
              whileInView={{
                opacity:1,
                y:0,
              }}
              viewport={{
                once:true,
              }}
              transition={{
                delay:index * .1,
              }}
              className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >

              <div className="flex items-center gap-4">

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <Icon size={20}/>
                </div>


                <div>
                  <p className="font-semibold text-slate-900">
                    {item.title}
                  </p>

                  <p className="text-sm text-slate-500">
                    Automation Template
                  </p>
                </div>

              </div>


              <motion.div
                animate={{
                  opacity:[
                    .5,
                    1,
                    .5
                  ]
                }}
                transition={{
                  duration:2,
                  repeat:Infinity,
                  delay:index*.3
                }}
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  item.status === "Running"
                  ? "bg-blue-100 text-blue-600"
                  : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {item.status}
              </motion.div>

            </motion.div>
          );
        })}


        <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-900 px-5 py-4 text-white">

          <span className="text-sm text-slate-300">
            Available Automations
          </span>

          <span className="text-xl font-bold">
            42+
          </span>

        </div>


      </div>

    </WidgetFrame>
  );
}
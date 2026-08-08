"use client";

import { motion } from "framer-motion";
import { Clock, BarChart3, ShieldCheck, Sparkles } from "lucide-react";

const advantages = [
  {
    icon: Clock,
    title: "Save admin time",
    description:
      "Students, schedules, attendance and grades in one place — no more spreadsheets.",
  },
  {
    icon: BarChart3,
    title: "Real-time insights",
    description:
      "Live dashboards that update as the day happens, not at the end of term.",
  },
  {
    icon: ShieldCheck,
    title: "Secure by design",
    description:
      "Role-based access, careful permissions and your data kept safe.",
  },
  {
    icon: Sparkles,
    title: "Adopted in days",
    description:
      "Setup in an afternoon. Staff pick it up before the first Monday.",
  },
];

export function AdvantagesSection() {
  return (
    <section className="bg-white">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {advantages.map(({ icon: Icon, title, description }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-60px" }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: "easeOut" }}
            className="border-b border-dashed border-hairline p-6 transition-transform duration-300 ease-in-out hover:scale-[1.02] sm:p-8 lg:border-r lg:last:border-r-0"
          >
            <div className="mb-5 flex items-center gap-2">
              <span className="flex h-[25px] w-[25px] items-center justify-center rounded-full bg-brand">
                <Icon className="h-[14px] w-[14px] text-white" />
              </span>
              <h3 className="text-[20px] font-bold leading-8 tracking-[-0.6px] text-navy lg:text-[24px]">
                {title}
              </h3>
            </div>
            <p className="text-[15px] leading-6 text-navy/80">{description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

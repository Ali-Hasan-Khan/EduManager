"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { LoginButton } from "@/components/auth/login-button";

const cards = [
  {
    eyebrow: "Everything in one quiet place",
    title: "Student records, timetables & grades — together.",
    keywords: ["Students", "Attendance", "Timetables", "Grades", "Analytics"],
    image: "/light-dashboard.png",
    alt: "EduManager records and analytics dashboard",
  },
  {
    eyebrow: "Built for calm, busy days",
    title: "Made for the people who keep a school moving.",
    keywords: ["One login", "Role-based access", "Reports", "Live sync"],
    image: "/light-dark-dashboard.png",
    alt: "EduManager dark dashboard",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: "-80px" },
};

export function CardStackingSection() {
  return (
    <section id="features" className="mt-24 bg-white lg:mt-[150px]">
      <div className="mx-auto max-w-[1920px]">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="px-4 pb-8 sm:px-8"
        >
          <h2 className="text-[24px] font-bold tracking-[-0.6px] text-navy lg:text-[28px]">
            One platform, made for every school day.
          </h2>
        </motion.div>

        <div className="flex flex-col gap-6 lg:gap-0">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              {...fadeUp}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="group grid grid-cols-1 overflow-hidden border-t-[3px] border-white bg-navy text-white lg:grid-cols-2 lg:min-h-[560px]"
            >
              <div
                className={`flex flex-col justify-between gap-10 p-8 sm:p-12 lg:p-16 ${
                  i === 1 ? "lg:order-2" : ""
                }`}
              >
                <div>
                  <p className="text-[15px] font-bold uppercase tracking-[0.12em] text-brand">
                    {card.eyebrow}
                  </p>
                  <h3 className="mt-5 max-w-[520px] text-[28px] font-bold leading-[1.1] tracking-[-1.8px] sm:text-[38px] lg:text-[44px]">
                    {card.title}
                  </h3>
                  <div className="mt-8 flex flex-wrap gap-[2px]">
                    {card.keywords.map((keyword) => (
                      <span
                        key={keyword}
                        className="flex items-center gap-[5px] rounded-[44px] border border-white/20 px-4 py-2.5 text-[14px] font-bold text-white sm:text-[15px]"
                      >
                        <Check
                          className="h-3 w-3 text-brand"
                          strokeWidth={3}
                        />
                        {keyword}
                      </span>
                    ))}
                  </div>
                </div>
                <LoginButton asChild>
                  <span className="group flex cursor-pointer items-center gap-[5px]">
                    <span className="flex h-[70px] w-[70px] items-center justify-center rounded-full border border-white/20 transition-colors group-hover:bg-brand">
                      <ArrowRight className="h-4 w-4 text-white" />
                    </span>
                    <span className="text-[18px] font-bold">Learn more</span>
                  </span>
                </LoginButton>
              </div>
              <div
                className={`flex h-[320px] items-center justify-center overflow-hidden bg-navy-deep lg:h-full ${
                  i === 1 ? "lg:order-1" : ""
                }`}
              >
                <Image
                  src={card.image}
                  alt={card.alt}
                  width={1440}
                  height={900}
                  className="h-full w-full object-contain p-6 transition-transform duration-700 ease-in-out group-hover:scale-[1.06] sm:p-10 lg:p-14"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

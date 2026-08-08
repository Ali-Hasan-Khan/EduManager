"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Mail, Phone } from "lucide-react";
import { CtaPill } from "@/components/home/cta-pill";

const services = [
  "Student records",
  "Scheduling",
  "Attendance",
  "Grades",
  "Analytics",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
};

export function HeroSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto w-[95%] max-w-[1100px] pb-4 pt-32 text-center sm:pt-36 lg:pt-44">
        {/* Headline */}
        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto max-w-[900px] text-[36px] font-bold leading-[112%] tracking-[-1.4px] text-navy sm:text-[44px] lg:text-[62px] lg:tracking-[-2.4px]"
        >
          Calm software for{" "}
          <span className="text-brand">thoughtful schools.</span>
        </motion.h1>

        {/* Description */}
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
          className="mx-auto mt-6 max-w-[680px] text-[16px] font-bold leading-6 tracking-[-0.7px] text-navy sm:text-[18px]"
        >
          Student records, timetables, attendance and grades — together in one
          quiet platform. Your team spends less time on admin, more time
          teaching.
        </motion.p>

        {/* Services overview pills */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mx-auto mt-10 flex max-w-[760px] flex-wrap justify-center gap-[3px]"
        >
          {services.map((service, i) => (
            <motion.span
              key={service}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
              className="flex items-center gap-[5px] rounded-full bg-navy py-2.5 pl-2.5 pr-4 text-[13px] font-bold tracking-[-0.3px] text-white sm:text-[15px]"
            >
              <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-brand">
                <Check className="h-3 w-3 text-white" strokeWidth={3.5} />
              </span>
              {service}
            </motion.span>
          ))}
        </motion.div>

        {/* Big CTA */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="mt-10 flex justify-center"
        >
          <CtaPill className="h-[72px] min-w-[200px] px-10 text-[20px] sm:h-[104px] sm:px-14 sm:text-[22px]">
            Get started free
          </CtaPill>
        </motion.div>

        {/* Contact pills */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
          className="mt-14 flex flex-wrap justify-center gap-2.5"
        >
          <a
            href="mailto:hello@edumanager.alihk.tech"
            className="flex cursor-pointer items-center gap-2.5 rounded-full border border-hairline px-5 py-2.5 text-[15px] font-bold tracking-[-0.4px] text-navy transition-colors hover:border-brand sm:text-[16px]"
          >
            <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-brand">
              <Mail className="h-[11px] w-[11px] text-white" />
            </span>
            hello@edumanager.alihk.tech
          </a>
          <a
            href="mailto:hello@edumanager.alihk.tech?subject=Book%20a%20demo"
            className="flex cursor-pointer items-center gap-2.5 rounded-full border border-hairline px-5 py-2.5 text-[15px] font-bold tracking-[-0.4px] text-navy transition-colors hover:border-brand sm:text-[16px]"
          >
            <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-brand">
              <Phone className="h-[11px] w-[11px] text-white" />
            </span>
            Book a demo
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
          </a>
        </motion.div>
      </div>

      {/* Hero image */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease: "easeOut" }}
        className="mt-12 w-full bg-brand-soft/60"
      >
        <div className="mx-auto aspect-[16/9] w-full max-w-[1440px]">
          <Image
            src="/light-dashboard.png"
            alt="EduManager dashboard"
            width={1440}
            height={900}
            priority
            className="h-full w-full object-contain"
          />
        </div>
      </motion.div>
    </section>
  );
}

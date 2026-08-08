"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";
import { LoginButton } from "@/components/auth/login-button";
import { Parallax } from "@/components/home/parallax";

const audiences = [
  "K-12 schools",
  "Districts",
  "Universities",
  "Private schools",
  "Training centers",
];

const services = [
  "Student records",
  "Timetables & scheduling",
  "Attendance tracking",
  "Assignments & grading",
  "Live analytics",
  "Staff & resources",
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: false, margin: "-80px" },
};

export function ServicesSection() {
  return (
    <section className="mt-20 bg-white lg:mt-[120px]">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="px-4 sm:px-8"
        >
          <div className="mb-6 mt-6 flex flex-wrap gap-1.5">
            {audiences.map((audience) => (
              <span
                key={audience}
                className="flex items-center gap-[3px] rounded-full border border-hairline px-2 py-1 text-[13px] font-bold tracking-[-0.2px] text-navy"
              >
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full bg-brand">
                  <Check className="h-[10px] w-[10px] text-white" strokeWidth={3.5} />
                </span>
                {audience}
              </span>
            ))}
          </div>

          <p className="max-w-[580px] text-[15px] font-bold leading-6 tracking-[-0.7px] text-navy sm:text-[18px]">
            One platform for the people, schedules, classes and numbers that
            keep a school moving — beautifully organized, always in sync.
          </p>

          <div className="mt-8 border-t border-dashed border-hairline">
            {services.map((service, i) => (
              <motion.div
                key={service}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false, margin: "-60px" }}
                transition={{ duration: 0.4, delay: i * 0.06, ease: "easeOut" }}
                className="border-b border-dashed border-hairline py-5 sm:px-6 sm:py-6"
              >
                <h3 className="text-[20px] font-bold tracking-[-0.6px] text-navy lg:text-[24px]">
                  {service}
                </h3>
              </motion.div>
            ))}
          </div>

          <div className="py-8">
            <p className="mb-4 max-w-[300px] text-[15px] font-bold leading-[19px] tracking-[-0.6px] text-navy">
              Have a question? We&apos;re happy to help.
            </p>
            <LoginButton asChild>
              <span className="inline-flex cursor-pointer items-center gap-2 text-[15px] font-bold text-navy underline underline-offset-4 transition-colors hover:text-brand">
                Contact us
                <ArrowRight className="h-4 w-4" />
              </span>
            </LoginButton>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: false, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative h-[420px] overflow-hidden lg:h-auto"
        >
          <Parallax className="absolute inset-x-0 -top-16 h-[calc(100%+8rem)]">
            <Image
              src="/login-bg.png"
              alt="EduManager in use"
              width={1664}
              height={2304}
              className="h-full w-full object-cover transition-transform duration-700 ease-in-out hover:scale-105"
            />
          </Parallax>
        </motion.div>
      </div>
    </section>
  );
}

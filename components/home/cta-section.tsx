"use client";

import { motion } from "framer-motion";
import { CtaPill } from "@/components/home/cta-pill";

export function CTASection() {
  return (
    <section className="mb-24 bg-white px-4 pt-24 text-center sm:px-8 lg:pt-[200px]">
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
        className="mx-auto max-w-[900px] text-[32px] font-bold leading-[109%] tracking-[-1.96px] text-navy sm:text-[44px] lg:text-[66px]"
      >
        Ready to give your school{" "}
        <span className="text-brand">more time to teach?</span>
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
        className="mt-8 flex justify-center lg:mt-10"
      >
        <CtaPill className="h-[72px] min-w-[200px] px-10 text-[20px] sm:h-[104px] sm:px-14 sm:text-[22px]">
          Start your journey
        </CtaPill>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8, delay: 0.25 }}
        className="mt-6 text-[15px] font-bold text-navy/60"
      >
        Free 30-day trial · No credit card required
      </motion.p>
    </section>
  );
}

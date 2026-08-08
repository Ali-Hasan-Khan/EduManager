"use client";

import { motion } from "framer-motion";

const values = [
  {
    number: "01",
    label: "One calm place for everything.",
    className: "bg-navy lg:-rotate-[5deg] lg:translate-x-[24px]",
  },
  {
    number: "02",
    label: "Clear for every role.",
    className: "bg-brand lg:rotate-[2deg] lg:-translate-y-[40px]",
  },
  {
    number: "03",
    label: "Safe and always available.",
    className: "bg-navy lg:-translate-x-[24px] lg:translate-y-[16px]",
  },
];

export function ValuesSection() {
  return (
    <section id="values" className="mx-auto w-[95%] bg-white pt-20 lg:pt-[120px]">
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-10 text-[28px] font-bold tracking-[-1.2px] text-navy lg:mb-[100px] lg:text-[44px] lg:tracking-[-1px] lg:text-center"
      >
        What we believe in
      </motion.h2>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-0">
        {values.map(({ number, label, className }, i) => (
          <motion.div
            key={number}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, margin: "-80px" }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: "easeOut" }}
            className={`flex h-[220px] rounded-[22px] p-7 text-white transition-transform duration-300 lg:h-[370px] lg:p-[30px] lg:hover:-translate-y-2 lg:hover:scale-[1.03] ${className}`}
          >
            <div className="flex h-full flex-col justify-between">
              <p className="text-[18px] font-medium leading-tight lg:text-[21px]">
                {label}
              </p>
              <div className="text-[48px] font-bold leading-none tracking-[-1.4px] lg:text-[66px]">
                {number}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: false }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mx-auto mt-10 max-w-[540px] text-center text-[15px] font-bold leading-5 tracking-[-0.6px] text-navy lg:mt-[60px] lg:text-[16px]"
      >
        EduManager was built with educators, for educators — quiet, reliable
        software that keeps a school running smoothly, day after day.
      </motion.p>
    </section>
  );
}

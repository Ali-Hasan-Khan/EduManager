"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { LoginButton } from "@/components/auth/login-button";

const faqs = [
  {
    question: "How long does setup take?",
    answer:
      "Most schools are up and running in an afternoon. We migrate your data and train your staff before day one.",
  },
  {
    question: "Is it really free for small schools?",
    answer:
      "Yes. Schools under a certain size use the core features free, forever — no credit card required.",
  },
  {
    question: "Is our data secure?",
    answer:
      "Data is encrypted in transit and at rest, with role-based access so the right people see the right things.",
  },
  {
    question: "Do you offer training and support?",
    answer:
      "Every plan includes onboarding help and a real team on hand when you need it — no ticket queues.",
  },
  {
    question: "Can students and parents get access?",
    answer:
      "Yes — students see schedules, assignments and grades, while guardians get a calm read-only view.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="faq"
      className="grid grid-cols-1 gap-10 bg-white px-4 py-16 text-navy sm:px-8 lg:grid-cols-2 lg:py-[100px]"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <h2 className="text-[34px] font-bold leading-[44px] tracking-[-1px] text-navy lg:text-[44px] lg:leading-[66px]">
          Frequently asked questions
        </h2>
        <div className="mt-10">
          <p className="mb-4 max-w-[300px] text-[15px] font-bold leading-[19px] tracking-[-0.6px] text-navy">
            Still curious? Reach out — we reply fast.
          </p>
          <LoginButton asChild>
            <span className="inline-flex cursor-pointer items-center gap-2 text-[15px] font-bold text-navy underline underline-offset-4 transition-colors hover:text-brand">
              Talk to us
              <ArrowRight className="h-4 w-4" />
            </span>
          </LoginButton>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
      >
        {faqs.map((faq, index) => {
          const open = openIndex === index;
          return (
            <div key={faq.question} className="border-b border-dashed border-hairline py-6 lg:py-7">
              <button
                onClick={() => setOpenIndex(open ? -1 : index)}
                className="flex w-full items-center justify-between gap-5 text-left"
                aria-expanded={open}
              >
                <h3 className="text-[18px] font-bold leading-7 tracking-[-0.6px] text-navy lg:text-[24px]">
                  {faq.question}
                </h3>
                <span className="flex shrink-0 items-center">
                  <ChevronDown
                    className={cn(
                      "h-6 w-6 fill-navy text-navy transition-transform duration-300",
                      open && "rotate-180"
                    )}
                  />
                </span>
              </button>
              <div
                className={cn(
                  "grid transition-all duration-300 ease-in-out",
                  open ? "mt-6 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}
              >
                <div className="overflow-hidden">
                  <p className="max-w-[580px] text-[15px] font-medium leading-[19px] tracking-[-0.4px] text-navy">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </motion.div>
    </section>
  );
}

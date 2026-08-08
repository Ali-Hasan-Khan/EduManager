"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Mail, ArrowRight } from "lucide-react";
import { LoginButton } from "@/components/auth/login-button";
import { Logo } from "@/components/ui/logo";

const navigation = [
  { name: "Features", href: "/#features" },
  { name: "Values", href: "/#values" },
  { name: "FAQ", href: "/#faq" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <nav className="border-b border-hairline/60 bg-white shadow-[0_1px_5px_rgba(31,31,31,0.2)]">
        <div className="mx-auto flex h-16 max-w-[1920px] items-center justify-between px-4 sm:px-8">
          <Logo light={false} />

          {/* Desktop links */}
          <div className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[15px] font-bold tracking-[-0.4px] text-navy transition-colors hover:text-brand"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <LoginButton asChild>
              <span className="hidden cursor-pointer items-center gap-2 rounded-full border border-hairline px-4 py-2 text-[15px] font-bold tracking-[-0.4px] text-navy transition-colors hover:border-brand hover:text-brand sm:flex">
                Sign in
                <ArrowRight className="h-4 w-4" />
              </span>
            </LoginButton>
            <button
              onClick={() => setOpen(!open)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white transition-colors hover:bg-brand-deep"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Menu panel */}
        {open && (
          <div className="border-t border-hairline/60 bg-white">
            <div className="mx-auto grid max-w-[1920px] grid-cols-1 gap-10 px-4 py-8 sm:px-8 md:grid-cols-2 md:gap-16">
              <div>
                <div className="flex flex-col">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="border-b border-dashed border-hairline py-4 text-[26px] font-bold tracking-[-1.2px] text-navy transition-colors hover:text-brand"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <LoginButton asChild>
                    <span className="flex cursor-pointer items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-base font-bold text-white transition-all hover:bg-brand-deep">
                      Get started free
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </LoginButton>
                  <LoginButton asChild>
                    <span className="flex cursor-pointer items-center justify-center gap-2 rounded-full border border-hairline px-6 py-3 text-base font-bold text-navy transition-colors hover:border-brand hover:text-brand">
                      Sign in
                    </span>
                  </LoginButton>
                </div>
              </div>

              <div className="flex flex-col justify-center">
                <p className="text-[15px] font-bold uppercase tracking-[0.12em] text-brand">
                  Contact
                </p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  <a
                    href="mailto:hello@edumanager.alihk.tech"
                    className="flex items-center gap-2.5 rounded-full border border-hairline px-5 py-2.5 text-[15px] font-bold tracking-[-0.4px] text-navy transition-colors hover:border-brand"
                  >
                    <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-brand">
                      <Mail className="h-[11px] w-[11px] text-white" />
                    </span>
                    hello@edumanager.alihk.tech
                  </a>
                  <a
                    href="mailto:hello@edumanager.alihk.tech?subject=Book%20a%20demo"
                    className="flex items-center gap-2.5 rounded-full border border-hairline px-5 py-2.5 text-[15px] font-bold tracking-[-0.4px] text-navy transition-colors hover:border-brand"
                  >
                    <span className="flex h-[22px] w-[22px] items-center justify-center rounded-full bg-brand">
                      <Mail className="h-[11px] w-[11px] text-white" />
                    </span>
                    Book a demo
                  </a>
                </div>
                <p className="mt-8 max-w-[320px] text-[15px] leading-6 text-navy/60">
                  EduManager, Inc.
                  <br />
                  Bengaluru, Karnataka, India
                </p>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}

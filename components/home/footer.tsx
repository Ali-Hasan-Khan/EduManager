import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const CONTACT_EMAIL = "hello@edumanager.alihk.tech";

const columns = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/#features" },
      { name: "Integrations", href: "/integrations" },
      { name: "Changelog", href: "/changelog" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About us", href: `mailto:${CONTACT_EMAIL}` },
      { name: "Blog", href: "/blog" },
      { name: "Contact", href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Documentation", href: "/docs" },
      { name: "Help center", href: "/support" },
      { name: "API reference", href: "/docs/api" },
      { name: "Status", href: "/status" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative z-10 bg-navy text-white">
      {/* Animated wave */}
      <div
        className="pointer-events-none absolute -top-[60px] left-0 right-0 h-[60px] overflow-hidden lg:-top-[90px] lg:h-[90px]"
        aria-hidden="true"
      >
        <svg
          className="absolute bottom-0 left-0 h-[160px] w-[200%] animate-[wave-slide_22s_linear_infinite] fill-navy"
          preserveAspectRatio="none"
          viewBox="0 0 240 60"
        >
          <path d="M0 41 C 15 35, 30 33, 45 38 C 60 43, 78 48, 95 45 C 110 42, 117 41, 120 41 C 135 35, 150 33, 165 38 C 180 43, 198 48, 215 45 C 230 42, 237 41, 240 41 V 60 H 0 Z" />
        </svg>
      </div>

      <div className="px-4 pb-8 pt-16 sm:px-8 lg:pt-24">
        {/* Header */}
        <div>
          <Logo light />
          <p className="mt-3 max-w-[300px] text-[15px] font-bold tracking-[-0.2px] text-white/80">
            Calm software for thoughtful schools.
          </p>
        </div>

        {/* Middle grid */}
        <div className="mt-10 grid grid-cols-1 gap-10 pb-16 lg:grid-cols-2 lg:pb-24">
          <div>
            <div className="mb-10 flex flex-wrap gap-2.5">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-2.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[15px] font-bold tracking-[-0.3px] text-white transition-colors hover:border-brand"
              >
                <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-brand">
                  <Mail className="h-3 w-3 text-white" />
                </span>
                {CONTACT_EMAIL}
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Book%20a%20demo`}
                className="flex items-center gap-2.5 rounded-full border border-white/20 px-3.5 py-1.5 text-[15px] font-bold tracking-[-0.3px] text-white transition-colors hover:border-brand"
              >
                <span className="flex h-[26px] w-[26px] items-center justify-center rounded-full bg-brand">
                  <Phone className="h-3 w-3 text-white" />
                </span>
                Book a demo
              </a>
            </div>
            <address className="max-w-[320px] text-[15px] not-italic leading-6 text-white/80">
              EduManager, Inc.
              <br />
              Bengaluru, Karnataka, India
            </address>
          </div>

          <div className="flex flex-wrap justify-start gap-12 lg:justify-end">
            {columns.map((col) => (
              <ul key={col.title} className="space-y-3 text-[15px] font-bold text-white">
                <li className="mb-3 text-[15px] font-bold text-brand">{col.title}</li>
                {col.links.map((link) => (
                  <li key={link.name}>
                    {link.href.startsWith("mailto:") ? (
                      <a
                        href={link.href}
                        className="text-white/80 transition-colors hover:text-white"
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-white/80 transition-colors hover:text-white"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-wrap items-center justify-between gap-5 border-t border-white/15 pt-8">
          <p className="text-[15px] tracking-[-0.2px] text-white/70">
            © {new Date().getFullYear()} EduManager, Inc. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-6">
            {["Privacy Policy", "Terms of Service", "Cookies"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase().replace(/ /g, "-")}`}
                className="text-[15px] tracking-[-0.2px] text-white/70 transition-colors hover:text-white"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

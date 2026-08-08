import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import NextTopLoader from "nextjs-toploader";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "EduManager — Calm software for thoughtful schools",
    template: "%s · EduManager",
  },
  description:
    "EduManager gathers student records, scheduling, attendance and grades into one quiet, beautifully simple place for modern schools.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${dmSans.variable} ${dmSans.className} font-sans`}
      >
        <SessionProvider>
          <MotionConfig reducedMotion="user">
            <div className="dark:bg-boxdark-2 dark:text-bodydark">
              <NextTopLoader color="#3f84b8" showSpinner={false} />
              {children}
              <Toaster />
            </div>
          </MotionConfig>
        </SessionProvider>
      </body>
    </html>
  );
}

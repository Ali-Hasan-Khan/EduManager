import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  markClassName?: string;
  showText?: boolean;
  href?: string;
  light?: boolean;
}

export function Logo({
  className,
  markClassName,
  showText = true,
  href = "/",
  light = true,
}: LogoProps) {
  return (
    <Link
      href={href}
      className={cn("flex items-center gap-2.5", className)}
      aria-label="EduManager home"
    >
      <span
        className={cn(
          "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand text-white shadow-[0_4px_12px_-4px_rgba(2,107,178,0.5)]",
          markClassName
        )}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-[18px] w-[18px]"
          aria-hidden="true"
        >
          <path d="M22 10 12 5 2 10l10 5 10-5z" />
          <path d="M6 12.5V16c0 1.5 2.7 3 6 3s6-1.5 6-3v-3.5" />
        </svg>
      </span>
      {showText && (
        <span
          className={cn(
            "text-lg font-bold tracking-tight",
            light ? "text-white" : "text-navy"
          )}
        >
          Edu<span className="text-brand">Manager</span>
        </span>
      )}
    </Link>
  );
}

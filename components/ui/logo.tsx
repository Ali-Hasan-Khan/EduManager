import Link from "next/link";
import Image from "next/image";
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
          "flex h-9 w-9 shrink-0 items-center justify-center",
          markClassName
        )}
      >
        <Image
          src={light ? "/edumanager-mark-white.svg" : "/edumanager-mark.svg"}
          alt="EduManager"
          width={36}
          height={36}
          className="h-9 w-9"
          priority
        />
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

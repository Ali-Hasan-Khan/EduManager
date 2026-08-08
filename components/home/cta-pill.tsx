import { cn } from "@/lib/utils";
import { LoginButton } from "@/components/auth/login-button";

interface CtaPillProps {
  children: React.ReactNode;
  className?: string;
}

export function CtaPill({ children, className }: CtaPillProps) {
  return (
    <LoginButton asChild>
      <span
        className={cn(
          "group relative inline-flex cursor-pointer select-none items-center justify-center overflow-hidden rounded-full bg-brand text-white transition-all duration-300 ease-in-out hover:scale-[1.03] hover:bg-brand-deep",
          className
        )}
      >
        <span className="pointer-events-none absolute inset-0 scale-0 rounded-full bg-white/25 transition-transform duration-500 ease-out group-hover:scale-[2.2]" />
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>
      </span>
    </LoginButton>
  );
}

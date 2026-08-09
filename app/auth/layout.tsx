import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/ui/logo";

const CONTACT_EMAIL = "hello@edumanager.alihk.tech";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="relative flex min-h-screen flex-col items-center overflow-hidden bg-white px-4 pt-10 pb-8 font-sans text-navy antialiased">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-15%] h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(63,132,184,0.12),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-[-20%] right-[-12%] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(63,132,184,0.08),transparent_65%)] blur-2xl" />
      </div>

      {/* Back to home */}
      <Link
        href="/"
        className="absolute left-5 top-5 z-10 inline-flex items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2 text-[15px] font-bold tracking-[-0.4px] text-navy transition-colors hover:border-brand hover:text-brand"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to home
      </Link>

      <div className="relative flex w-full max-w-md flex-1 flex-col">
        <div className="mb-6 flex justify-center">
          <Logo light={false} />
        </div>

        {children}
      </div>

      <p className="mt-6 pb-2 text-center text-[14px] font-bold text-navy/50">
        Questions?{" "}
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="text-brand transition-colors hover:text-brand-deep hover:underline"
        >
          {CONTACT_EMAIL}
        </a>
      </p>
    </main>
  );
};

export default AuthLayout;

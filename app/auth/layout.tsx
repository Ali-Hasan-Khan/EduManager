import { Logo } from "@/components/ui/logo";

const CONTACT_EMAIL = "hello@edumanager.alihk.tech";

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white px-4 py-12 font-sans text-navy antialiased">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-[-15%] h-[32rem] w-[52rem] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(63,132,184,0.12),transparent_65%)] blur-2xl" />
        <div className="absolute bottom-[-20%] right-[-12%] h-[24rem] w-[24rem] rounded-full bg-[radial-gradient(circle,rgba(63,132,184,0.08),transparent_65%)] blur-2xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Logo light={false} />
        </div>

        {children}

        <p className="mt-8 text-center text-[14px] font-bold text-navy/50">
          Questions?{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-brand transition-colors hover:text-brand-deep hover:underline"
          >
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </main>
  );
};

export default AuthLayout;

"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { FormError } from "@/components/form-error";
import { FormSuccess } from "@/components/form-success";
import { demoLogin } from "@/actions/demo-login";
import { UserRole } from "@prisma/client";
import {
  Crown,
  GraduationCap,
  BookOpen,
  Info,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

export const DemoLoginForm = () => {
  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [isPending, startTransition] = useTransition();
  const [pendingRole, setPendingRole] = useState<UserRole | null>(null);

  const handleDemoLogin = (role: UserRole) => {
    setError("");
    setSuccess("");
    setPendingRole(role);

    startTransition(async () => {
      try {
        await demoLogin(role);
        setSuccess("Demo user ready for login");
        window.location.href = "/home";
      } catch (error) {
        if (error instanceof Error && error.message.includes('NEXT_REDIRECT')) {
          return;
        } else {
          setError("Something went wrong!");
        }
      } finally {
        setPendingRole(null);
      }
    });
  };

  const demoRoles = [
    {
      role: UserRole.ADMIN,
      title: "Administrator",
      description: "Full system access with management capabilities",
      icon: Crown,
      gradient: "from-brand to-brand-deep",
    },
    {
      role: UserRole.TEACHER,
      title: "Teacher",
      description: "Educator access for class and assignment management",
      icon: GraduationCap,
      gradient: "from-navy to-navy-deep",
    },
    {
      role: UserRole.STUDENT,
      title: "Student",
      description: "Student portal for viewing classes and assignments",
      icon: BookOpen,
      gradient: "from-navy-deep to-navy",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="space-y-4">
        <div className="text-center">
          <h2 className="text-[24px] font-bold tracking-[-0.6px] text-navy">
            Try a live demo
          </h2>
          <div className="mx-auto mt-1.5 h-1 w-12 rounded-full bg-brand" />
          <p className="mt-2 text-sm text-navy/60">
            Explore EduManager as any role — instantly, no sign-up needed.
          </p>
        </div>

        <div className="space-y-2.5">
          {demoRoles.map(
            ({ role, title, description, icon: Icon, gradient }) => (
              <Card
                key={role}
                className="group flex items-center gap-4 rounded-2xl border border-hairline bg-brand-soft/40 p-3.5 transition-all duration-300 hover:border-brand/40 hover:bg-white"
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${gradient} text-white shadow-[0_8px_20px_-8px_rgba(16,55,96,0.4)]`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-bold text-navy">{title}</h3>
                  <p className="mt-0.5 truncate text-xs text-navy/60">
                    {description}
                  </p>
                </div>
                <Button
                  disabled={isPending}
                  onClick={() => handleDemoLogin(role)}
                  className="group relative h-10 shrink-0 overflow-hidden rounded-full bg-brand px-5 text-sm font-bold text-white transition-all duration-200 hover:scale-[1.03] hover:bg-brand-deep disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="pointer-events-none absolute inset-0 scale-0 rounded-full bg-white/25 transition-transform duration-500 ease-out group-hover:scale-[2.2]" />
                  <span className="relative z-10 inline-flex items-center">
                    {isPending && pendingRole === role
                      ? "Signing in..."
                      : "Login"}
                    {!(isPending && pendingRole === role) && (
                      <ArrowRight className="ml-2 h-4 w-4" />
                    )}
                  </span>
                </Button>
              </Card>
            )
          )}
        </div>

        <FormError message={error} />
        <FormSuccess message={success} />

        {/* Disclaimer */}
        <div className="rounded-xl border border-brand/25 bg-brand-soft/50 p-4">
          <div className="flex items-start gap-3">
            <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-brand" />
            <div>
              <h4 className="text-sm font-medium text-navy">
                Demo environment notice
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-navy/70">
                This is a demonstration environment with limited functionality
                and sample data. All actions are restricted to demo content
                only.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

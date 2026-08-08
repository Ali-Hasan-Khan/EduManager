"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FormError } from "@/components/form-error";
import { FormSuccess } from "@/components/form-success";
import { demoLogin } from "@/actions/demo-login";
import { UserRole } from "@prisma/client";
import {
  Crown,
  GraduationCap,
  BookOpen,
  Shield,
  Users,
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
      features: [
        "Manage all users",
        "System configuration",
        "Full data access",
      ],
      restrictions: ["Demo data only", "No real user deletion"],
    },
    {
      role: UserRole.TEACHER,
      title: "Teacher",
      description: "Educator access for class and assignment management",
      icon: GraduationCap,
      gradient: "from-navy to-navy-deep",
      features: ["Manage classes", "Create assignments", "Take attendance"],
      restrictions: ["Limited to demo classes", "Pre-configured schedule"],
    },
    {
      role: UserRole.STUDENT,
      title: "Student",
      description: "Student portal for viewing classes and assignments",
      icon: BookOpen,
      gradient: "from-navy-deep to-navy",
      features: ["View schedule", "Check assignments", "Track attendance"],
      restrictions: ["Read-only access", "Demo classroom only"],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="space-y-5">
        <div className="text-center">
          <h2 className="text-[26px] font-bold tracking-[-0.6px] text-navy">
            Try a live demo
          </h2>
          <div className="mx-auto mt-2 h-1 w-12 rounded-full bg-brand" />
          <p className="mt-3 text-sm text-navy/60">
            Explore EduManager as any role — instantly, no sign-up needed.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {demoRoles.map(
            ({
              role,
              title,
              description,
              icon: Icon,
              gradient,
              features,
              restrictions,
            }) => (
              <Card
                key={role}
                className="group relative overflow-hidden rounded-3xl border border-hairline bg-brand-soft/40 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/40 hover:bg-white"
              >
                <CardHeader className="flex flex-row items-center gap-4 pb-4">
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} text-white shadow-[0_8px_20px_-8px_rgba(16,55,96,0.4)]`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <CardTitle className="text-base font-bold text-navy">
                      {title}
                    </CardTitle>
                    <CardDescription className="mt-0.5 text-xs text-navy/60">
                      {description}
                    </CardDescription>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 pb-5">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy/70">
                        <Shield className="h-3 w-3 text-brand-deep" />
                        Features
                      </h4>
                      <ul className="space-y-1.5">
                        {features.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-center gap-2 text-xs text-navy/70"
                          >
                            <span className="h-1 w-1 shrink-0 rounded-full bg-brand" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="mb-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-navy/50">
                        <Users className="h-3 w-3 text-navy/50" />
                        Demo limits
                      </h4>
                      <ul className="space-y-1.5">
                        {restrictions.map((restriction, index) => (
                          <li
                            key={index}
                            className="flex items-center gap-2 text-xs text-navy/50"
                          >
                            <span className="h-1 w-1 shrink-0 rounded-full bg-navy/40" />
                            {restriction}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Button
                    disabled={isPending}
                    onClick={() => handleDemoLogin(role)}
                    className={`h-10 w-full rounded-xl bg-gradient-to-r ${gradient} text-white border-0 transition-all duration-200 hover:opacity-90`}
                    size="sm"
                  >
                    {isPending && pendingRole === role
                      ? "Signing in..."
                      : `Login as ${title}`}
                    {!(isPending && pendingRole === role) && (
                      <ArrowRight className="ml-2 h-3.5 w-3.5" />
                    )}
                  </Button>
                </CardContent>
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

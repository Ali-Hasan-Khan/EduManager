"use client";

import * as z from "zod";
import { useForm } from "react-hook-form";
import { useState, useTransition } from "react";
import { useSearchParams } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, ArrowLeft } from "lucide-react";
import { signIn } from "next-auth/react";

import { LoginSchema } from "@/schemas";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { CardWrapper } from "@/components/auth/card-wrapper";
import { Button } from "@/components/ui/button";
import { FormError } from "@/components/form-error";
import { FormSuccess } from "@/components/form-success";

const inputClasses =
  "h-11 rounded-xl border-hairline bg-brand-soft/50 px-4 text-navy placeholder:text-navy/40 shadow-none transition-all duration-200 focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20";

export const LoginForm = () => {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/home";
  const urlError =
    searchParams.get("error") === "OAuthAccountNotLinked"
      ? "Email already in use with different provider!"
      : searchParams.get("error") === "CredentialsSignin"
        ? "Invalid credentials!"
        : "";

  const [error, setError] = useState<string | undefined>("");
  const [success, setSuccess] = useState<string | undefined>("");
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof LoginSchema>) => {
    setError("");
    setSuccess("");

    startTransition(async () => {
      try {
        const result = await signIn("credentials", {
          email: values.email,
          password: values.password,
          redirect: false, // Don't redirect automatically
        });

        if (result?.error) {
          // Handle specific errors
          if (result.error === "CredentialsSignin") {
            setError("Invalid email or password. Please try again.");
          } else if (result.error === "OAuthAccountNotLinked") {
            setError("Email already in use with different provider!");
          } else {
            setError("An error occurred during login. Please try again.");
          }
          return;
        }

        if (result?.ok) {
          setSuccess("Login successful! Redirecting...");

          // Small delay to show success message
          setTimeout(() => {
            // Force a full page reload to ensure session is updated
            window.location.href = callbackUrl;
          }, 1000);
        }
      } catch (err) {
        console.error("Login error:", err);
        setError("An unexpected error occurred. Please try again.");
      }
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <CardWrapper headerLabel="Welcome back">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-navy/70">
                      Email
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        disabled={isPending}
                        placeholder="you@school.edu"
                        type="email"
                        className={inputClasses}
                      />
                    </FormControl>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-navy/70">
                      Password
                    </FormLabel>
                    <FormControl>
                      <div className="relative">
                        <Input
                          {...field}
                          disabled={isPending}
                          placeholder="Enter your password"
                          type={showPassword ? "text" : "password"}
                          className={`${inputClasses} pr-11`}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-navy/40 transition-colors hover:text-navy"
                          disabled={isPending}
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </FormControl>
                    <div className="flex items-center justify-between">
                      <Button
                        size="sm"
                        variant="link"
                        asChild
                        className="px-0 font-normal text-navy/60 hover:text-brand"
                        disabled={isPending}
                      >
                        <Link href="/auth/reset">Forgot password?</Link>
                      </Button>
                    </div>
                    <FormMessage className="text-red-400" />
                  </FormItem>
                )}
              />
            </div>
            <FormError message={error || urlError} />
            <FormSuccess message={success} />
            <Button
              disabled={isPending}
              type="submit"
              className="h-12 w-full rounded-full bg-brand text-base font-bold text-white shadow-[0_10px_28px_-10px_rgba(63,132,184,0.7)] transition-all duration-200 hover:scale-[1.02] hover:bg-brand-deep disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  Signing in...
                </>
              ) : (
                "Sign in"
              )}
            </Button>
            <Button
              asChild
              variant="ghost"
              className="h-10 w-full rounded-full text-navy/60 hover:bg-navy/[0.04] hover:text-navy transition-colors duration-200"
              disabled={isPending}
            >
              <Link href="/" className="gap-2">
                <ArrowLeft className="h-3.5 w-3.5" />
                Back to home
              </Link>
            </Button>
          </form>
        </Form>
      </CardWrapper>
    </motion.div>
  );
};

"use client";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Header } from "@/components/auth/header";
import { BackButton } from "@/components/auth/back-button";

interface CardWrapperProps {
  children: React.ReactNode;
  headerLabel: string;
  backButtonLabel?: string;
  backButtonHref?: string;
}

export const CardWrapper = ({
  children,
  headerLabel,
  backButtonLabel,
  backButtonHref,
}: CardWrapperProps) => {
  return (
    <Card className="relative w-full max-w-md mx-auto overflow-hidden rounded-[28px] border border-hairline bg-white shadow-[0_24px_80px_-24px_rgba(16,55,96,0.25)]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-navy via-brand to-brand-deep" />
      <CardHeader className="text-center pb-6 pt-10">
        <Header label={headerLabel} />
      </CardHeader>
      <CardContent className="px-8 pb-4">{children}</CardContent>
      {backButtonLabel && backButtonHref ? (
        <CardFooter className="px-8 pb-8 pt-0">
          <BackButton label={backButtonLabel} href={backButtonHref} />
        </CardFooter>
      ) : null}
    </Card>
  );
};

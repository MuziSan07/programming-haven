"use client";

import { useAuth } from "@/lib/auth";
import { planDate } from "@/lib/plans";
import { PageHeader } from "@/components/ui";
import PricingSection from "@/components/plans/PricingSection";

export default function PlansPage() {
  const { user } = useAuth();
  const { enforced, name, expires_at: ends } = user.plan;
  return (
    <div className="mx-auto max-w-6xl animate-fade-up">
      <PageHeader eyebrow="Plans" title="Your Plan"
        description={!enforced ? "Your account can use every part of Programmers Heaven."
          : ends ? `You are on ${name} until ${planDate(ends)}.` : `You are on ${name}.`} />
      <PricingSection />
    </div>
  );
}

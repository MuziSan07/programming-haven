"use client";

import { useAuth } from "@/lib/auth";
import { useApi } from "@/lib/useApi";
import { ErrorState, PageLoader } from "@/components/ui";
import PlanCards from "./PlanCards";

/** Loads the plans and shows them, with a note while everything is still free. */
export default function PricingSection() {
  const { loading: signingIn } = useAuth();
  const { data, error, loading, reload } = useApi("/api/plans");
  if (loading || signingIn) return <PageLoader />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  return (
    <>
      {!data.enabled && (
        <p className="mb-8 rounded-md border border-line bg-surface-2 px-5 py-4 text-[15px]">
          <span className="font-semibold">Everything is free during the beta.</span>{" "}
          <span className="text-muted">These are the plans we will offer afterwards. You do not need to choose one now.</span>
        </p>
      )}
      <PlanCards data={data} />
    </>
  );
}

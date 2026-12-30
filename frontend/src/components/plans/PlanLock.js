import { Lock } from "lucide-react";
import { Button } from "@/components/ui";

/** Shown in place of a page or result that the account's plan does not include. */
export default function PlanLock({ title, message }) {
  return (
    <div className="card mx-auto flex max-w-xl flex-col items-center px-8 py-14 text-center">
      <Lock className="size-9 text-brand" aria-hidden="true" />
      <h1 className="mt-5 text-2xl font-bold tracking-tight">{title}</h1>
      <p className="mt-2 max-w-sm text-muted">{message}</p>
      <Button href="/plans" className="mt-7">See Plans</Button>
    </div>
  );
}

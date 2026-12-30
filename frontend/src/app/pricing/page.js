import { Faq, PageHero, SectionTitle, SitePage } from "@/components/site/Marketing";
import PricingSection from "@/components/plans/PricingSection";

export const metadata = {
  title: "Pricing",
  description: "Start free, then pick the plan that fits how you learn. Applying for jobs is always free.",
};

export default function PricingPage() {
  return (
    <SitePage>
      <PageHero eyebrow="PRICING" title="Start Free, Pay for What You Need"
        intro="Try the first lessons for nothing. Choose a plan when you want more languages, a career coach or the full interview practice. Applying for jobs is always free." />
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-8">
        <PricingSection />
      </section>
      <section className="border-t border-line">
        <div className="mx-auto max-w-4xl px-4 py-20 sm:px-8">
          <SectionTitle title="Questions About Plans" />
          <Faq items={[
            ["Do I pay to apply for jobs?", "No. Your job profile, your resume, your applications and every vetting step for a role are free."],
            ["Which skills can I choose on Basic?", "Any three of Python, Java, C++, JavaScript, TypeScript and Go. Gold opens all six."],
            ["What happens when my plan ends?", "Your account goes back to Free. Your progress is kept and is there when you come back."],
          ]} />
        </div>
      </section>
    </SitePage>
  );
}

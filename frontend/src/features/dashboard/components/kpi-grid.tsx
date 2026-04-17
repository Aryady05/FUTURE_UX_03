import { Card } from "@/components/ui/card";
import { formatPercent } from "@/lib/utils";
import { useCountUp } from "@/features/dashboard/hooks/use-count-up";
import type { LeadMetric } from "@/features/dashboard/data/mock-crm";

export function KpiGrid({ metrics }: { metrics: LeadMetric[] }) {
  return (
    <section className="mb-6 grid gap-4 xl:grid-cols-4">
      {metrics.map((metric, index) => (
        <KpiCard key={metric.label} metric={metric} index={index} />
      ))}
    </section>
  );
}

function KpiCard({ metric, index }: { metric: LeadMetric; index: number }) {
  const countUpValue = useCountUp(
    metric.label === "Conversion Rate" ? Math.floor(metric.value) : metric.value,
    1000
  );

  return (
    <Card
      className="p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in-up"
      style={{
        animationDelay: `${index * 100}ms`,
      } as React.CSSProperties}
    >
      <p className="text-sm font-medium text-slate-500">{metric.label}</p>
      <p className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-slate-950 transition-colors duration-300">
        {metric.label === "Conversion Rate"
          ? formatPercent(countUpValue / 100)
          : countUpValue.toLocaleString()}
      </p>
      <p className="mt-2 text-sm text-slate-500">{metric.delta}</p>
    </Card>
  );
}

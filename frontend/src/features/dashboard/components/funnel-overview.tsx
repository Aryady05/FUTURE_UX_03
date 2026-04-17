"use client";

import { Card } from "@/components/ui/card";
import type { FunnelDatum } from "@/features/dashboard/data/mock-crm";

const gradientMap: Record<string, string> = {
  New: "from-slate-700 via-slate-600 to-slate-500",
  Contacted: "from-sky-700 via-sky-600 to-sky-500",
  Qualified: "from-blue-700 via-blue-600 to-indigo-500",
  Converted: "from-emerald-600 via-teal-500 to-cyan-400",
};

const glowMap: Record<string, string> = {
  New: "shadow-slate-900/25",
  Contacted: "shadow-sky-900/25",
  Qualified: "shadow-blue-900/25",
  Converted: "shadow-emerald-900/25",
};

export function FunnelOverview({ data }: { data: FunnelDatum[] }) {
  const maxValue = Math.max(...data.map((item) => item.value));

  return (
    <Card className="p-6 animate-fade-in-up" style={{ animationDelay: "200ms" } as React.CSSProperties}>
      <div className="rounded-[28px] border border-slate-200/70 bg-linear-to-br from-slate-950 via-slate-900 to-slate-800 p-5 text-white">
        <div className="space-y-3">
          {data.map((item, index) => {
            const widthPercent = (item.value / maxValue) * 100;

            return (
              <div
                key={item.stage}
                className="rounded-[24px] border border-white/10 bg-white/6 p-3 animate-fade-in-up"
                style={{ animationDelay: `${300 + index * 100}ms` } as React.CSSProperties}
              >
                <div className="rounded-[20px] bg-white/8 p-2">
                  <div
                    className={`flex h-20 min-w-[160px] items-center justify-between rounded-[18px] bg-linear-to-r ${gradientMap[item.stage]} px-5 shadow-xl ${glowMap[item.stage]} transition-all duration-700 hover:shadow-2xl hover:scale-105 cursor-pointer`}
                    style={{
                      width: `${Math.max(widthPercent, 20)}%`,
                      animation: `slide-in-right 0.8s ease-out ${300 + index * 100}ms forwards`,
                      transformOrigin: "left",
                    } as React.CSSProperties}
                  >
                    <span className="text-base font-semibold tracking-[0.02em] text-white/95">
                      {item.stage}
                    </span>
                    <span className="text-sm font-medium text-white/80">{item.value}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}

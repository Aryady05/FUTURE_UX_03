import { Card } from "@/components/ui/card";
import type { ActivityItem } from "@/features/dashboard/data/mock-crm";

export function ActivityTimeline({ activities }: { activities: ActivityItem[] }) {
  return (
    <Card className="p-6 animate-fade-in-up" style={{ animationDelay: "400ms" } as React.CSSProperties}>
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">Activity timeline</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">
            Team motion across leads, clients, and tasks
          </h2>
        </div>
        <p className="text-sm text-slate-500">Updated in real time from CRM events</p>
      </div>

      <div className="mt-6 space-y-4">
        {activities.map((activity, index) => {
          return (
            <article
              key={activity.id}
              className="space-y-1 border-l-2 border-slate-200 pl-4 animate-fade-in-up transition-all duration-300 hover:border-slate-300"
              style={{ animationDelay: `${500 + index * 50}ms` } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-slate-400">●</span>
                  <h3 className="font-semibold text-slate-900">{activity.title}</h3>
                </div>
                <p className="whitespace-nowrap text-sm text-slate-500">{activity.timestamp}</p>
              </div>
              <p className="text-sm text-slate-600">{activity.description}</p>
            </article>
          );
        })}
      </div>
    </Card>
  );
}

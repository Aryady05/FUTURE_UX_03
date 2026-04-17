"use client";

import { CalendarClock } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { TaskItem } from "@/features/dashboard/data/mock-crm";
import { type TaskBucket, useDashboardStore } from "@/features/dashboard/stores/dashboard-store";
import { cn } from "@/lib/utils";

const bucketLabels: { label: string; value: TaskBucket }[] = [
  { label: "All", value: "all" },
  { label: "Due Today", value: "due-today" },
  { label: "Overdue", value: "overdue" },
  { label: "Upcoming", value: "upcoming" },
];

const priorityTone = {
  High: "danger",
  Medium: "warning",
  Low: "neutral",
} as const;

export function TasksPanel({ tasks }: { tasks: TaskItem[] }) {
  const taskBucket = useDashboardStore((state) => state.taskBucket);
  const setTaskBucket = useDashboardStore((state) => state.setTaskBucket);

  return (
    <Card className="p-6 animate-fade-in-up" style={{ animationDelay: "300ms" } as React.CSSProperties}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500">Tasks</p>
          <h2 className="mt-1 text-xl font-semibold tracking-tight text-slate-950">
            Action queue
          </h2>
        </div>
        <div className="rounded-2xl bg-slate-950/5 p-3 text-slate-700 transition-transform duration-300 hover:scale-110">
          <CalendarClock className="h-5 w-5" />
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {bucketLabels.map((bucket) => (
          <button
            key={bucket.value}
            type="button"
            onClick={() => setTaskBucket(bucket.value)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition",
              taskBucket === bucket.value
                ? "bg-slate-950 text-white"
                : "border border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900",
            )}
          >
            {bucket.label}
          </button>
        ))}
      </div>

      <div className="mt-5 space-y-3">
        {tasks.map((task, index) => (
          <article
            key={task.id}
            className="rounded-[22px] border border-slate-200/80 bg-white/85 p-4 transition-all duration-300 hover:border-slate-300 hover:shadow-md hover:-translate-y-0.5 animate-fade-in-up"
            style={{ animationDelay: `${400 + index * 50}ms` } as React.CSSProperties}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-900">{task.title}</h3>
                <p className="mt-1 text-sm text-slate-500">
                  {task.company} • Owner: {task.owner}
                </p>
              </div>
              <Badge variant={priorityTone[task.priority]}>{task.priority}</Badge>
            </div>
            <div className="mt-4 flex items-center justify-between gap-3 text-sm">
              <span className="text-slate-500">{task.category}</span>
              <span className="font-medium text-slate-700">{task.dueLabel}</span>
            </div>
          </article>
        ))}
      </div>
    </Card>
  );
}

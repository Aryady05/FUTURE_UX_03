"use client";

import { KpiGrid } from "@/features/dashboard/components/kpi-grid";
import { FunnelOverview } from "@/features/dashboard/components/funnel-overview";
import { TasksPanel } from "@/features/dashboard/components/tasks-panel";
import { ActivityTimeline } from "@/features/dashboard/components/activity-timeline";
import { useDashboardData } from "@/features/dashboard/hooks/use-dashboard-data";
import { useDashboardStore } from "@/features/dashboard/stores/dashboard-store";

export function DashboardShell() {
  const { data, isLoading } = useDashboardData();
  const search = useDashboardStore((state) => state.search).trim().toLowerCase();
  const taskBucket = useDashboardStore((state) => state.taskBucket);

  if (isLoading || !data) {
    return (
      <div className="flex min-h-[220px] items-center justify-center text-slate-500">
        Loading Leadora dashboard...
      </div>
    );
  }

  const filteredTasks = data.taskItems.filter((task) => {
    const matchesSearch =
      !search ||
      [task.title, task.company, task.owner, task.category].some((value) =>
        value.toLowerCase().includes(search),
      );

    const bucketMap = {
      all: true,
      "due-today": task.category === "Due Today",
      overdue: task.category === "Overdue",
      upcoming: task.category === "Upcoming",
    } as const;

    return matchesSearch && bucketMap[taskBucket];
  });

  const filteredActivities = data.activityItems.filter((activity) =>
    !search
      ? true
      : [activity.title, activity.description, activity.timestamp].some((value) =>
          value.toLowerCase().includes(search),
        ),
  );

  return (
    <>
      <div className="mb-2 px-1 animate-fade-in-up">
        <h2 className="text-xl font-semibold tracking-tight text-slate-950">
          Clean visibility into your sales motion
        </h2>
      </div>

      <KpiGrid metrics={data.metrics} />

      <section className="grid gap-3 xl:grid-cols-[1.6fr_1fr] transition-all duration-500">
        <FunnelOverview data={data.funnelData} />
        <TasksPanel tasks={filteredTasks} />
      </section>

      <ActivityTimeline activities={filteredActivities} />
    </>
  );
}

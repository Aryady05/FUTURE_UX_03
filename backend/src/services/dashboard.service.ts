import { query } from "../db/pool.js";
import type {
  DashboardActivity,
  DashboardMetric,
  DashboardTask,
  FunnelDatum,
  LeadStage,
  TaskPriority,
} from "../types/domain.js";
import { formatActivityTimestamp, formatDueLabel, formatTaskCategory } from "../utils/date.js";

const funnelColors: Record<LeadStage, string> = {
  New: "#c7d2fe",
  Contacted: "#93c5fd",
  Qualified: "#60a5fa",
  Converted: "#2563eb",
};

type CountRow = { count: string };
type FunnelRow = { stage: LeadStage; value: string };
type TaskRow = {
  id: string;
  title: string;
  company: string;
  owner: string;
  due_at: Date;
  priority: TaskPriority;
};
type ActivityRow = {
  id: string;
  title: string;
  description: string;
  created_at: Date;
  type: "lead" | "task" | "client";
};

export async function getDashboardSnapshot() {
  const [leadCount, convertedCount, pendingTasksCount, funnelResult, taskResult, activityResult] =
    await Promise.all([
      query<CountRow>(`select count(*)::text as count from leads`),
      query<CountRow>(`select count(*)::text as count from leads where stage = 'Converted'`),
      query<CountRow>(`select count(*)::text as count from tasks where status <> 'Done'`),
      query<FunnelRow>(
        `
          select stage, count(*)::text as value
          from leads
          group by stage
        `,
      ),
      query<TaskRow>(
        `
          select
            t.id,
            t.title,
            c.name as company,
            u.name as owner,
            t.due_at,
            t.priority
          from tasks t
          join clients c on c.id = t.client_id
          join users u on u.id = t.owner_id
          where t.status <> 'Done'
          order by t.due_at asc
          limit 6
        `,
      ),
      query<ActivityRow>(
        `
          select id, title, description, created_at, type
          from activities
          order by created_at desc
          limit 8
        `,
      ),
    ]);

  const totalLeads = Number(leadCount.rows[0]?.count ?? 0);
  const convertedLeads = Number(convertedCount.rows[0]?.count ?? 0);
  const pendingTasks = Number(pendingTasksCount.rows[0]?.count ?? 0);
  const conversionRate = totalLeads === 0 ? 0 : (convertedLeads / totalLeads) * 100;

  const stageOrder: LeadStage[] = ["New", "Contacted", "Qualified", "Converted"];
  const funnelLookup = new Map(
    funnelResult.rows.map((row) => [row.stage, Number.parseInt(row.value, 10)]),
  );

  const metrics: DashboardMetric[] = [
    {
      label: "Total Leads",
      value: totalLeads,
      delta: `${convertedLeads} converted so far`,
      tone: "accent",
    },
    {
      label: "Converted Clients",
      value: convertedLeads,
      delta: `${conversionRate.toFixed(1)}% overall close rate`,
      tone: "success",
    },
    {
      label: "Pending Tasks",
      value: pendingTasks,
      delta: `${taskResult.rows.filter((task) => formatTaskCategory(new Date(task.due_at)) === "Overdue").length} overdue`,
      tone: "warning",
    },
    {
      label: "Conversion Rate",
      value: Number(conversionRate.toFixed(1)),
      delta: "Tracked from lead to client",
      tone: "accent",
    },
  ];

  const funnelData: FunnelDatum[] = stageOrder.map((stage) => ({
    stage,
    value: funnelLookup.get(stage) ?? 0,
    fill: funnelColors[stage],
  }));

  const taskItems: DashboardTask[] = taskResult.rows.map((task) => ({
    id: task.id,
    title: task.title,
    company: task.company,
    owner: task.owner,
    dueLabel: formatDueLabel(new Date(task.due_at)),
    category: formatTaskCategory(new Date(task.due_at)),
    priority: task.priority,
  }));

  const activityItems: DashboardActivity[] = activityResult.rows.map((activity) => ({
    id: activity.id,
    title: activity.title,
    description: activity.description,
    timestamp: formatActivityTimestamp(new Date(activity.created_at)),
    type: activity.type,
  }));

  return {
    metrics,
    funnelData,
    taskItems,
    activityItems,
  };
}

export type LeadStage = "New" | "Contacted" | "Qualified" | "Converted";
export type TaskCategory = "Due Today" | "Overdue" | "Upcoming";
export type TaskPriority = "High" | "Medium" | "Low";

export type LeadMetric = {
  label: string;
  value: number;
  delta: string;
  tone: "accent" | "success" | "warning";
};

export type FunnelDatum = {
  stage: LeadStage;
  value: number;
  fill: string;
};

export type TaskItem = {
  id: string;
  title: string;
  company: string;
  owner: string;
  dueLabel: string;
  category: TaskCategory;
  priority: TaskPriority;
};

export type ActivityItem = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "lead" | "task" | "client";
};

export const funnelData: FunnelDatum[] = [
  { stage: "New", value: 320, fill: "#c7d2fe" },
  { stage: "Contacted", value: 240, fill: "#93c5fd" },
  { stage: "Qualified", value: 148, fill: "#60a5fa" },
  { stage: "Converted", value: 62, fill: "#2563eb" },
];

export const taskItems: TaskItem[] = [
  {
    id: "task-1",
    title: "Follow up with Northstar Labs",
    company: "Northstar Labs",
    owner: "Ava",
    dueLabel: "Today, 11:00 AM",
    category: "Due Today",
    priority: "High",
  },
  {
    id: "task-2",
    title: "Send proposal to Solstice Cloud",
    company: "Solstice Cloud",
    owner: "Rahul",
    dueLabel: "Missed yesterday",
    category: "Overdue",
    priority: "High",
  },
  {
    id: "task-3",
    title: "Book demo with VertexIQ",
    company: "VertexIQ",
    owner: "Mina",
    dueLabel: "Tomorrow, 2:30 PM",
    category: "Upcoming",
    priority: "Medium",
  },
  {
    id: "task-4",
    title: "Review expansion notes for NovaStack",
    company: "NovaStack",
    owner: "Ava",
    dueLabel: "Friday, 4:00 PM",
    category: "Upcoming",
    priority: "Low",
  },
  {
    id: "task-5",
    title: "Qualify inbound request from Quorbit",
    company: "Quorbit",
    owner: "Liam",
    dueLabel: "Today, 3:45 PM",
    category: "Due Today",
    priority: "Medium",
  },
];

export const activityItems: ActivityItem[] = [
  {
    id: "activity-1",
    title: "Lead moved to Qualified",
    description: "Northstar Labs completed discovery and was marked ready for solutioning.",
    timestamp: "10 minutes ago",
    type: "lead",
  },
  {
    id: "activity-2",
    title: "Task completed",
    description: "Rahul closed the pricing review task for Solstice Cloud.",
    timestamp: "45 minutes ago",
    type: "task",
  },
  {
    id: "activity-3",
    title: "New client conversion",
    description: "BluePeak signed the annual plan after a 14-day trial period.",
    timestamp: "Today, 9:12 AM",
    type: "client",
  },
  {
    id: "activity-4",
    title: "Lead assigned",
    description: "Quorbit was assigned to Mina for follow-up after the website inquiry.",
    timestamp: "Yesterday",
    type: "lead",
  },
];

export const metrics: LeadMetric[] = [
  { label: "Total Leads", value: 320, delta: "+12.4% this month", tone: "accent" },
  { label: "Converted Clients", value: 62, delta: "+8 wins this week", tone: "success" },
  { label: "Pending Tasks", value: 18, delta: "5 need attention", tone: "warning" },
  { label: "Conversion Rate", value: 19.4, delta: "+2.1 pts vs last month", tone: "accent" },
];

export async function getDashboardData() {
  await new Promise((resolve) => setTimeout(resolve, 120));

  return {
    metrics,
    funnelData,
    taskItems,
    activityItems,
  };
}

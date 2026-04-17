export type LeadStage = "New" | "Contacted" | "Qualified" | "Converted";
export type TaskPriority = "High" | "Medium" | "Low";
export type TaskCategory = "Due Today" | "Overdue" | "Upcoming";

export type DashboardMetric = {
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

export type DashboardTask = {
  id: string;
  title: string;
  company: string;
  owner: string;
  dueLabel: string;
  category: TaskCategory;
  priority: TaskPriority;
};

export type DashboardActivity = {
  id: string;
  title: string;
  description: string;
  timestamp: string;
  type: "lead" | "task" | "client";
};

export type AuthenticatedUser = {
  id: string;
  email: string;
  name: string;
};

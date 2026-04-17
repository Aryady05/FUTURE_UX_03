"use client";

import { create } from "zustand";

export type TaskBucket = "all" | "due-today" | "overdue" | "upcoming";

type DashboardState = {
  search: string;
  taskBucket: TaskBucket;
  setSearch: (value: string) => void;
  setTaskBucket: (value: TaskBucket) => void;
};

export const useDashboardStore = create<DashboardState>((set) => ({
  search: "",
  taskBucket: "all",
  setSearch: (value) => set({ search: value }),
  setTaskBucket: (value) => set({ taskBucket: value }),
}));

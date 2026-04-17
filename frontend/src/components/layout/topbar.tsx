"use client";

import { usePathname } from "next/navigation";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDashboardStore } from "@/features/dashboard/stores/dashboard-store";

const pageCopy = {
  "/": {
    eyebrow: "Leadora CRM",
    title: "Welcome Back, Aryan",
    placeholder: "Search leads, tasks, or activities",
  },
  "/leads": {
    eyebrow: "Leads",
    title: "Lead tracking",
    placeholder: "Search contacts, companies, or sources",
  },
  "/pipeline": {
    eyebrow: "Pipeline",
    title: "Pipeline overview",
    placeholder: "Search pipeline stages or opportunities",
  },
  "/clients": {
    eyebrow: "Clients",
    title: "Client accounts",
    placeholder: "Search clients, plans, or owners",
  },
  "/tasks": {
    eyebrow: "Tasks",
    title: "Task management",
    placeholder: "Search tasks, owners, or due dates",
  },
  "/settings": {
    eyebrow: "Settings",
    title: "Workspace settings",
    placeholder: "Search workspace preferences",
  },
} as const;

export function Topbar() {
  const pathname = usePathname();
  const search = useDashboardStore((state) => state.search);
  const setSearch = useDashboardStore((state) => state.setSearch);
  const currentPage = pageCopy[pathname as keyof typeof pageCopy] ?? pageCopy["/"];

  return (
    <header className="flex flex-col gap-4 px-1 py-1 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-slate-950">
          {currentPage.title}
        </h1>
      </div>

      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="relative min-w-[280px] flex-1 md:w-[320px]">
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            aria-label="Search dashboard"
            className="border-transparent bg-white/70 pl-11"
            placeholder={currentPage.placeholder}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>
    </header>
  );
}

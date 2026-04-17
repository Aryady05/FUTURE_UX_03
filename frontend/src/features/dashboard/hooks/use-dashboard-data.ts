"use client";

import { useQuery } from "@tanstack/react-query";
import { getDashboardData } from "@/features/dashboard/data/mock-crm";

export function useDashboardData() {
  return useQuery({
    queryKey: ["dashboard-data"],
    queryFn: getDashboardData,
  });
}

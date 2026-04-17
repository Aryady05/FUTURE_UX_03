"use client";

import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";

export function CrmShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen p-4 lg:p-6">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 xl:flex-row">
        <Sidebar />
        <div className="hidden w-px shrink-0 bg-[color:var(--border)] xl:block" />
        <div className="flex min-w-0 flex-1 flex-col gap-4 px-1">
          <Topbar />
          <section className="flex flex-col gap-4 px-1 py-1">{children}</section>
        </div>
      </div>
    </main>
  );
}

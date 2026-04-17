"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  BriefcaseBusiness,
  ChartColumnBig,
  CheckSquare,
  FolderCog,
  LayoutDashboard,
  SlidersHorizontal,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/" },
  { label: "Leads", icon: Users, href: "/leads" },
  { label: "Pipeline", icon: ChartColumnBig, href: "/pipeline" },
  { label: "Clients", icon: BriefcaseBusiness, href: "/clients" },
  { label: "Tasks", icon: CheckSquare, href: "/tasks" },
  { label: "Settings", icon: FolderCog, href: "/settings" },
];

export function Sidebar() {
  const pathname = usePathname();
  const [openModal, setOpenModal] = useState<"filters" | "notifications" | "profile" | null>(null);

  return (
    <aside className="hidden w-[220px] shrink-0 px-1 py-3 xl:flex xl:flex-col">
      <div className="mb-6 px-2">
        <p
          className="text-[1.8rem] leading-none font-semibold tracking-[-0.06em] text-slate-900"
          style={{ fontFamily: "var(--font-brand)" }}
        >
          Leadora
        </p>
      </div>

      <nav className="space-y-1">
        {navigationItems.map(({ label, icon: Icon, href }) => {
          const active = pathname === href;

          return (
            <Link
              key={label}
              href={href}
            className={cn(
              "flex w-full items-center gap-2.5 rounded-lg px-3.5 py-2.5 text-left text-sm font-medium transition",
              active
                ? "text-slate-900"
                : "text-slate-600 hover:bg-white/60 hover:text-slate-900",
            )}
          >
            <Icon className="h-4 w-4" />
            {label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto border-t border-[color:var(--border)] pt-3">
        <div className="space-y-2 px-0.5">
          <button
            type="button"
            onClick={() => setOpenModal("filters")}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[color:var(--border)] bg-white/70 px-3 text-sm font-medium text-slate-600 transition hover:bg-white"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>

          <button
            type="button"
            onClick={() => setOpenModal("notifications")}
            className="flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-[color:var(--border)] bg-white/70 px-3 text-sm font-medium text-slate-600 transition hover:bg-white"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            Notifications
          </button>

          <button
            type="button"
            onClick={() => setOpenModal("profile")}
            className="flex w-full items-center gap-2.5 px-0.5 py-2 text-left transition hover:text-slate-950"
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-950 text-xs font-semibold text-white">
              AR
            </div>
            <div className="min-w-0 hidden 2xl:block">
              <p className="truncate text-sm font-semibold text-slate-900">Aryan</p>
            </div>
          </button>
        </div>
      </div>

      {/* Modal Backdrop */}
      {openModal && (
        <div
          className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm"
          onClick={() => setOpenModal(null)}
        />
      )}

      {/* Filters Modal */}
      {openModal === "filters" && (
        <div className="fixed bottom-1/2 left-1/2 z-50 w-96 max-w-[90vw] -translate-x-1/2 translate-y-1/2 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
            <button
              onClick={() => setOpenModal(null)}
              className="text-slate-500 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 space-y-4">
            <div>
              <label className="text-sm font-medium text-slate-700">Lead Stage</label>
              <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                <option>All</option>
                <option>New</option>
                <option>Contacted</option>
                <option>Qualified</option>
                <option>Converted</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700">Owner</label>
              <select className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm">
                <option>All</option>
                <option>Ava</option>
                <option>Rahul</option>
                <option>Mina</option>
                <option>Liam</option>
              </select>
            </div>
            <button className="w-full rounded-lg bg-slate-950 py-2 text-sm font-medium text-white hover:bg-slate-800">
              Apply Filters
            </button>
          </div>
        </div>
      )}

      {/* Notifications Modal */}
      {openModal === "notifications" && (
        <div className="fixed bottom-1/2 left-1/2 z-50 w-96 max-w-[90vw] -translate-x-1/2 translate-y-1/2 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Notifications</h2>
            <button
              onClick={() => setOpenModal(null)}
              className="text-slate-500 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 space-y-3">
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="text-sm font-medium text-slate-900">Lead moved to Qualified</p>
              <p className="text-xs text-slate-500">Northstar Labs - 10 minutes ago</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="text-sm font-medium text-slate-900">Task completed</p>
              <p className="text-xs text-slate-500">Rahul closed pricing review - 45 minutes ago</p>
            </div>
            <div className="rounded-lg border border-slate-200 p-3">
              <p className="text-sm font-medium text-slate-900">New client conversion</p>
              <p className="text-xs text-slate-500">BluePeak signed annual plan - Today</p>
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {openModal === "profile" && (
        <div className="fixed bottom-1/2 left-1/2 z-50 w-96 max-w-[90vw] -translate-x-1/2 translate-y-1/2 rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Profile</h2>
            <button
              onClick={() => setOpenModal(null)}
              className="text-slate-500 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <div className="mt-4 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-950 text-lg font-semibold text-white">
              AR
            </div>
            <p className="mt-3 text-lg font-semibold text-slate-900">Aryan Rao</p>
            <p className="text-sm text-slate-500">Sales Director</p>
            <div className="mt-4 space-y-2">
              <button className="w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50">
                View Profile
              </button>
              <button className="w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50">
                Settings
              </button>
              <button className="w-full rounded-lg border border-slate-200 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}

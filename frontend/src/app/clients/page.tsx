"use client";

import { useState } from "react";
import { CrmShell } from "@/components/layout/crm-shell";
import { Card } from "@/components/ui/card";
import { clientRows } from "@/features/crm/data/mock-pages";
import { Eye, CheckSquare, Phone, ChevronDown } from "lucide-react";

type FilterKey = "owner" | "industry" | "health";

// Health status helper
function getHealthStatus(health: number) {
  if (health >= 85) return { label: "Healthy", color: "bg-green-100 text-green-700 border-green-200" };
  if (health >= 70) return { label: "At Risk", color: "bg-orange-100 text-orange-700 border-orange-200" };
  return { label: "Growing", color: "bg-blue-100 text-blue-700 border-blue-200" };
}

export default function ClientsPage() {
  const [filters, setFilters] = useState<Record<FilterKey, string>>({
    owner: "",
    industry: "",
    health: "",
  });
  const [selectedClient, setSelectedClient] = useState<string | null>(null);

  const filteredClients = clientRows.filter((client) => {
    if (filters.owner && client.owner !== filters.owner) return false;
    if (filters.industry && client.industry !== filters.industry) return false;
    if (filters.health) {
      if (filters.health === "healthy" && client.health < 85) return false;
      if (filters.health === "at-risk" && (client.health < 70 || client.health >= 85)) return false;
      if (filters.health === "growing" && client.health >= 70) return false;
    }
    return true;
  });

  const handleFilterChange = (key: FilterKey, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? "" : value,
    }));
  };

  const handleClientClick = (clientName: string) => {
    setSelectedClient(clientName);
    // Could navigate to detail page: router.push(`/clients/${clientName}`)
  };

  const uniqueOwners = Array.from(new Set(clientRows.map((c) => c.owner)));
  const uniqueIndustries = Array.from(new Set(clientRows.map((c) => c.industry)));

  return (
    <CrmShell>
      {/* Filter Bar */}
      <div className="mb-6 flex gap-3 items-center rounded-lg border border-slate-200 bg-white px-6 py-3">
        <span className="text-sm font-medium text-slate-600">Filter:</span>

        {/* Owner Filter */}
        <div className="relative group">
          <button className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-slate-400 transition-colors">
            Owner
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <div className="absolute left-0 top-full mt-1 hidden group-hover:flex flex-col bg-white border border-slate-200 rounded-lg shadow-lg z-20 min-w-max">
            {uniqueOwners.map((owner) => (
              <button
                key={owner}
                onClick={() => handleFilterChange("owner", owner)}
                className={`px-4 py-2 text-sm text-left hover:bg-slate-50 ${
                  filters.owner === owner ? "font-semibold text-slate-950 bg-slate-50" : "text-slate-700"
                }`}
              >
                {owner}
              </button>
            ))}
          </div>
        </div>

        {/* Industry Filter */}
        <div className="relative group">
          <button className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-slate-400 transition-colors">
            Industry
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <div className="absolute left-0 top-full mt-1 hidden group-hover:flex flex-col bg-white border border-slate-200 rounded-lg shadow-lg z-20 min-w-max">
            {uniqueIndustries.map((industry) => (
              <button
                key={industry}
                onClick={() => handleFilterChange("industry", industry)}
                className={`px-4 py-2 text-sm text-left hover:bg-slate-50 ${
                  filters.industry === industry ? "font-semibold text-slate-950 bg-slate-50" : "text-slate-700"
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
        </div>

        {/* Health Score Filter */}
        <div className="relative group">
          <button className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-slate-400 transition-colors">
            Health Score
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <div className="absolute left-0 top-full mt-1 hidden group-hover:flex flex-col bg-white border border-slate-200 rounded-lg shadow-lg z-20 min-w-max">
            <button
              onClick={() => handleFilterChange("health", "healthy")}
              className={`px-4 py-2 text-sm text-left hover:bg-slate-50 ${
                filters.health === "healthy" ? "font-semibold text-slate-950 bg-slate-50" : "text-slate-700"
              }`}
            >
              Healthy
            </button>
            <button
              onClick={() => handleFilterChange("health", "at-risk")}
              className={`px-4 py-2 text-sm text-left hover:bg-slate-50 ${
                filters.health === "at-risk" ? "font-semibold text-slate-950 bg-slate-50" : "text-slate-700"
              }`}
            >
              At Risk
            </button>
            <button
              onClick={() => handleFilterChange("health", "growing")}
              className={`px-4 py-2 text-sm text-left hover:bg-slate-50 ${
                filters.health === "growing" ? "font-semibold text-slate-950 bg-slate-50" : "text-slate-700"
              }`}
            >
              Growing
            </button>
          </div>
        </div>

        {/* Clear Filters */}
        {(filters.owner || filters.industry || filters.health) && (
          <button
            onClick={() => setFilters({ owner: "", industry: "", health: "" })}
            className="text-xs font-medium text-slate-500 hover:text-slate-700 ml-auto"
          >
            Clear filters
          </button>
        )}
      </div>

      {/* Client Cards Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {filteredClients.length > 0 ? (
          filteredClients.map((client) => {
            const healthStatus = getHealthStatus(client.health);
            const isSelected = selectedClient === client.name;

            return (
              <Card
                key={client.name}
                onClick={() => handleClientClick(client.name)}
                className={`p-5 cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-1 group ${
                  isSelected ? "ring-2 ring-slate-950" : ""
                }`}
              >
                {/* Header - Client Name and Badge */}
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <p className="text-lg font-bold text-slate-950">{client.name}</p>
                    <p className="mt-1 text-sm text-slate-500">
                      {client.industry} • {client.plan}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium border whitespace-nowrap ${healthStatus.color}`}
                  >
                    {healthStatus.label}
                  </span>
                </div>

                {/* Health Score with Progress Bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-1.5">
                    <p className="text-xs font-medium text-slate-600">Health Score</p>
                    <p className="text-sm font-semibold text-slate-900">{client.health}%</p>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        client.health >= 85
                          ? "bg-green-500"
                          : client.health >= 70
                          ? "bg-orange-500"
                          : "bg-blue-500"
                      }`}
                      style={{ width: `${client.health}%` }}
                    />
                  </div>
                </div>

                {/* Owner Info */}
                <p className="text-sm text-slate-500 mb-4">Owner: {client.owner}</p>

                {/* Quick Actions */}
                <div className="flex gap-2 pt-3 border-t border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-slate-950 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800 transition-colors">
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                    <CheckSquare className="h-3.5 w-3.5" />
                    Task
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors">
                    <Phone className="h-3.5 w-3.5" />
                    Contact
                  </button>
                </div>
              </Card>
            );
          })
        ) : (
          <div className="col-span-2 py-12 text-center">
            <p className="text-sm text-slate-500">No clients found matching your filters</p>
          </div>
        )}
      </div>
    </CrmShell>
  );
}

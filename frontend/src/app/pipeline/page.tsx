"use client";

import { useState } from "react";
import { CrmShell } from "@/components/layout/crm-shell";
import { Card } from "@/components/ui/card";
import { pipelineSummary, leadRows } from "@/features/crm/data/mock-pages";
import { Plus, ChevronDown } from "lucide-react";

const statusColors: Record<string, { bg: string; text: string; border: string }> = {
  New: { bg: "bg-slate-100", text: "text-slate-700", border: "border-slate-200" },
  Contacted: { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-200" },
  Qualified: { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-200" },
  Converted: { bg: "bg-green-100", text: "text-green-700", border: "border-green-200" },
};

type FilterKey = "status" | "source" | "date";

export default function PipelinePage() {
  const [filters, setFilters] = useState<Record<FilterKey, string>>({
    status: "",
    source: "",
    date: "",
  });
  const [selectedLead, setSelectedLead] = useState<string | null>(null);

  const filteredLeads = leadRows.filter((lead) => {
    if (filters.status && lead.stage !== filters.status) return false;
    if (filters.source && lead.source !== filters.source) return false;
    return true;
  });

  const handleFilterChange = (key: FilterKey, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key] === value ? "" : value,
    }));
  };

  const handleAddLead = () => {
    // Could be replaced with navigation or modal
    console.log("Add new lead");
  };

  const handleRowClick = (leadId: string) => {
    setSelectedLead(leadId);
    // Could navigate to detail page: router.push(`/leads/${leadId}`)
  };

  const uniqueStatuses = ["New", "Contacted", "Qualified", "Converted"];
  const uniqueSources = Array.from(new Set(leadRows.map((l) => l.source)));

  return (
    <CrmShell>
      {/* Summary Cards */}
      <div className="mb-6 grid gap-4 xl:grid-cols-4">
        {pipelineSummary.map((item) => (
          <Card key={item.stage} className="p-5">
            <p className="text-sm font-medium text-slate-500">{item.stage}</p>
            <p className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-slate-950">
              {item.deals}
            </p>
            <p className="mt-2 text-sm text-slate-500">{item.value} open value</p>
          </Card>
        ))}
      </div>

      {/* Leads Table */}
      <Card className="p-0 overflow-hidden">
        {/* Header with Title and Button */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">Pipeline Leads</h2>
            <p className="text-sm text-slate-500">{filteredLeads.length} leads</p>
          </div>
          <button
            onClick={handleAddLead}
            className="flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
          >
            <Plus className="h-4 w-4" />
            Add Lead
          </button>
        </div>

        {/* Filter Bar */}
        <div className="border-b border-slate-200 px-6 py-3 flex gap-3 items-center">
          <span className="text-sm font-medium text-slate-600">Filter:</span>

          {/* Status Filter */}
          <div className="relative group">
            <button className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-slate-400 transition-colors">
              Status
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <div className="absolute left-0 top-full mt-1 hidden group-hover:flex flex-col bg-white border border-slate-200 rounded-lg shadow-lg z-20 min-w-max">
              {uniqueStatuses.map((status) => (
                <button
                  key={status}
                  onClick={() => handleFilterChange("status", status)}
                  className={`px-4 py-2 text-sm text-left hover:bg-slate-50 ${
                    filters.status === status ? "font-semibold text-slate-950 bg-slate-50" : "text-slate-700"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Source Filter */}
          <div className="relative group">
            <button className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-slate-400 transition-colors">
              Source
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <div className="absolute left-0 top-full mt-1 hidden group-hover:flex flex-col bg-white border border-slate-200 rounded-lg shadow-lg z-20 min-w-max">
              {uniqueSources.map((source) => (
                <button
                  key={source}
                  onClick={() => handleFilterChange("source", source)}
                  className={`px-4 py-2 text-sm text-left hover:bg-slate-50 ${
                    filters.source === source ? "font-semibold text-slate-950 bg-slate-50" : "text-slate-700"
                  }`}
                >
                  {source}
                </button>
              ))}
            </div>
          </div>

          {/* Date Filter */}
          <div className="relative group">
            <button className="flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:border-slate-400 transition-colors">
              Date
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
            <div className="absolute left-0 top-full mt-1 hidden group-hover:flex flex-col bg-white border border-slate-200 rounded-lg shadow-lg z-20 min-w-max">
              <button className="px-4 py-2 text-sm text-left hover:bg-slate-50 text-slate-700">
                This Week
              </button>
              <button className="px-4 py-2 text-sm text-left hover:bg-slate-50 text-slate-700">
                This Month
              </button>
              <button className="px-4 py-2 text-sm text-left hover:bg-slate-50 text-slate-700">
                All Time
              </button>
            </div>
          </div>

          {/* Clear Filters */}
          {(filters.status || filters.source) && (
            <button
              onClick={() => setFilters({ status: "", source: "", date: "" })}
              className="text-xs font-medium text-slate-500 hover:text-slate-700 ml-auto"
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50">
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Source
                </th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  Value
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead) => (
                  <tr
                    key={lead.id}
                    onClick={() => handleRowClick(lead.id)}
                    className="border-b border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-slate-900">{lead.id}</td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-slate-900">{lead.contact}</p>
                        <p className="text-xs text-slate-500">{lead.company}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium border ${
                          statusColors[lead.stage].bg
                        } ${statusColors[lead.stage].text} ${statusColors[lead.stage].border}`}
                      >
                        {lead.stage}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">{lead.source}</td>
                    <td className="px-6 py-4 text-right text-sm font-semibold text-slate-900">
                      {lead.value}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-slate-500">
                    No leads found matching your filters
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </CrmShell>
  );
}

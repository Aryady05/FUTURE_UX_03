import { CrmShell } from "@/components/layout/crm-shell";
import { Card } from "@/components/ui/card";
import { leadRows } from "@/features/crm/data/mock-pages";

export default function LeadsPage() {
  return (
    <CrmShell>
      <div className="grid gap-4">
        {leadRows.map((lead) => (
          <Card key={lead.id} className="p-5">
            <div className="grid gap-3 md:grid-cols-[120px_1.2fr_1fr_1fr_auto] md:items-center">
              <p className="text-sm font-semibold text-slate-900">{lead.id}</p>
              <div>
                <p className="font-semibold text-slate-950">{lead.contact}</p>
                <p className="text-sm text-slate-500">{lead.company}</p>
              </div>
              <p className="text-sm font-medium text-slate-600">{lead.stage}</p>
              <p className="text-sm text-slate-500">{lead.source}</p>
              <p className="text-sm font-semibold text-slate-900">{lead.value}</p>
            </div>
          </Card>
        ))}
      </div>
    </CrmShell>
  );
}

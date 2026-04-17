import { CrmShell } from "@/components/layout/crm-shell";
import { Card } from "@/components/ui/card";
import { settingsGroups } from "@/features/crm/data/mock-pages";

export default function SettingsPage() {
  return (
    <CrmShell>
      <div className="grid gap-4 md:grid-cols-3">
        {settingsGroups.map((group) => (
          <Card key={group.title} className="p-5">
            <p className="text-lg font-semibold text-slate-950">{group.title}</p>
            <p className="mt-3 text-sm leading-6 text-slate-500">{group.description}</p>
          </Card>
        ))}
      </div>
    </CrmShell>
  );
}

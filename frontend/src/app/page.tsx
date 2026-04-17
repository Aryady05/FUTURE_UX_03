import { CrmShell } from "@/components/layout/crm-shell";
import { DashboardShell } from "@/features/dashboard/components/dashboard-shell";

export default function Home() {
  return (
    <CrmShell>
      <DashboardShell />
    </CrmShell>
  );
}

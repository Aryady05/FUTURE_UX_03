import { CrmShell } from "@/components/layout/crm-shell";
import { TasksPanel } from "@/features/dashboard/components/tasks-panel";
import { taskItems } from "@/features/dashboard/data/mock-crm";

export default function TasksPage() {
  return (
    <CrmShell>
      <TasksPanel tasks={taskItems} />
    </CrmShell>
  );
}

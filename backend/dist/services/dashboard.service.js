import { query } from "../db/pool.js";
import { formatActivityTimestamp, formatDueLabel, formatTaskCategory } from "../utils/date.js";
const funnelColors = {
    New: "#c7d2fe",
    Contacted: "#93c5fd",
    Qualified: "#60a5fa",
    Converted: "#2563eb",
};
export async function getDashboardSnapshot() {
    const [leadCount, convertedCount, pendingTasksCount, funnelResult, taskResult, activityResult] = await Promise.all([
        query(`select count(*)::text as count from leads`),
        query(`select count(*)::text as count from leads where stage = 'Converted'`),
        query(`select count(*)::text as count from tasks where status <> 'Done'`),
        query(`
          select stage, count(*)::text as value
          from leads
          group by stage
        `),
        query(`
          select
            t.id,
            t.title,
            c.name as company,
            u.name as owner,
            t.due_at,
            t.priority
          from tasks t
          join clients c on c.id = t.client_id
          join users u on u.id = t.owner_id
          where t.status <> 'Done'
          order by t.due_at asc
          limit 6
        `),
        query(`
          select id, title, description, created_at, type
          from activities
          order by created_at desc
          limit 8
        `),
    ]);
    const totalLeads = Number(leadCount.rows[0]?.count ?? 0);
    const convertedLeads = Number(convertedCount.rows[0]?.count ?? 0);
    const pendingTasks = Number(pendingTasksCount.rows[0]?.count ?? 0);
    const conversionRate = totalLeads === 0 ? 0 : (convertedLeads / totalLeads) * 100;
    const stageOrder = ["New", "Contacted", "Qualified", "Converted"];
    const funnelLookup = new Map(funnelResult.rows.map((row) => [row.stage, Number.parseInt(row.value, 10)]));
    const metrics = [
        {
            label: "Total Leads",
            value: totalLeads,
            delta: `${convertedLeads} converted so far`,
            tone: "accent",
        },
        {
            label: "Converted Clients",
            value: convertedLeads,
            delta: `${conversionRate.toFixed(1)}% overall close rate`,
            tone: "success",
        },
        {
            label: "Pending Tasks",
            value: pendingTasks,
            delta: `${taskResult.rows.filter((task) => formatTaskCategory(new Date(task.due_at)) === "Overdue").length} overdue`,
            tone: "warning",
        },
        {
            label: "Conversion Rate",
            value: Number(conversionRate.toFixed(1)),
            delta: "Tracked from lead to client",
            tone: "accent",
        },
    ];
    const funnelData = stageOrder.map((stage) => ({
        stage,
        value: funnelLookup.get(stage) ?? 0,
        fill: funnelColors[stage],
    }));
    const taskItems = taskResult.rows.map((task) => ({
        id: task.id,
        title: task.title,
        company: task.company,
        owner: task.owner,
        dueLabel: formatDueLabel(new Date(task.due_at)),
        category: formatTaskCategory(new Date(task.due_at)),
        priority: task.priority,
    }));
    const activityItems = activityResult.rows.map((activity) => ({
        id: activity.id,
        title: activity.title,
        description: activity.description,
        timestamp: formatActivityTimestamp(new Date(activity.created_at)),
        type: activity.type,
    }));
    return {
        metrics,
        funnelData,
        taskItems,
        activityItems,
    };
}

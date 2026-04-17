import { query } from "../db/pool.js";
import { formatActivityTimestamp, formatDueLabel, formatTaskCategory } from "../utils/date.js";

type LeadRow = {
  id: string;
  contact_name: string;
  email: string;
  company: string;
  stage: string;
  source: string;
  estimated_value: string;
  owner: string;
  created_at: Date;
};

type ClientRow = {
  id: string;
  name: string;
  industry: string;
  plan: string;
  annual_value: string;
  health_score: string;
  owner: string;
};

type TaskRow = {
  id: string;
  title: string;
  status: string;
  priority: string;
  due_at: Date;
  company: string;
  owner: string;
};

type ActivityRow = {
  id: string;
  title: string;
  description: string;
  type: string;
  created_at: Date;
};

export async function listLeads(search?: string, stage?: string) {
  const params: string[] = [];
  const filters: string[] = [];

  if (search) {
    params.push(`%${search}%`);
    filters.push(
      `(l.contact_name ilike $${params.length} or l.email ilike $${params.length} or c.name ilike $${params.length})`,
    );
  }

  if (stage) {
    params.push(stage);
    filters.push(`l.stage = $${params.length}`);
  }

  const whereClause = filters.length > 0 ? `where ${filters.join(" and ")}` : "";

  const result = await query<LeadRow>(
    `
      select
        l.id,
        l.contact_name,
        l.email,
        c.name as company,
        l.stage,
        l.source,
        l.estimated_value::text,
        u.name as owner,
        l.created_at
      from leads l
      join clients c on c.id = l.client_id
      join users u on u.id = l.owner_id
      ${whereClause}
      order by l.created_at desc
    `,
    params,
  );

  return result.rows.map((lead) => ({
    id: lead.id,
    contactName: lead.contact_name,
    email: lead.email,
    company: lead.company,
    stage: lead.stage,
    source: lead.source,
    estimatedValue: Number(lead.estimated_value),
    owner: lead.owner,
    createdAt: lead.created_at,
  }));
}

export async function listClients() {
  const result = await query<ClientRow>(
    `
      select
        c.id,
        c.name,
        c.industry,
        c.plan,
        c.annual_value::text,
        c.health_score::text,
        u.name as owner
      from clients c
      join users u on u.id = c.owner_id
      order by c.annual_value desc
    `,
  );

  return result.rows.map((client) => ({
    id: client.id,
    name: client.name,
    industry: client.industry,
    plan: client.plan,
    annualValue: Number(client.annual_value),
    healthScore: Number(client.health_score),
    owner: client.owner,
  }));
}

export async function listTasks(status?: string) {
  const params: string[] = [];
  const whereClause = status ? "where t.status = $1" : "";

  if (status) {
    params.push(status);
  }

  const result = await query<TaskRow>(
    `
      select
        t.id,
        t.title,
        t.status,
        t.priority,
        t.due_at,
        c.name as company,
        u.name as owner
      from tasks t
      join clients c on c.id = t.client_id
      join users u on u.id = t.owner_id
      ${whereClause}
      order by t.due_at asc
    `,
    params,
  );

  return result.rows.map((task) => ({
    id: task.id,
    title: task.title,
    status: task.status,
    priority: task.priority,
    dueAt: task.due_at,
    dueLabel: formatDueLabel(new Date(task.due_at)),
    category: formatTaskCategory(new Date(task.due_at)),
    company: task.company,
    owner: task.owner,
  }));
}

export async function listActivities(limit = 20) {
  const result = await query<ActivityRow>(
    `
      select id, title, description, type, created_at
      from activities
      order by created_at desc
      limit $1
    `,
    [limit],
  );

  return result.rows.map((activity) => ({
    id: activity.id,
    title: activity.title,
    description: activity.description,
    type: activity.type,
    createdAt: activity.created_at,
    timestamp: formatActivityTimestamp(new Date(activity.created_at)),
  }));
}

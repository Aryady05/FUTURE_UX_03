insert into users (id, name, email, password_hash, role)
values
  (
    '11111111-1111-1111-1111-111111111111',
    'Aryan Rao',
    'aryan@leadora.app',
    '$2b$10$3QjwMJ7WPAWXiUc00O.vMeaAokicJ70Z0dcXHqWfOlK41UPAKUFBm',
    'admin'
  ),
  (
    '22222222-2222-2222-2222-222222222222',
    'Ava Thompson',
    'ava@leadora.app',
    '$2b$10$3QjwMJ7WPAWXiUc00O.vMeaAokicJ70Z0dcXHqWfOlK41UPAKUFBm',
    'manager'
  ),
  (
    '33333333-3333-3333-3333-333333333333',
    'Rahul Mehta',
    'rahul@leadora.app',
    '$2b$10$3QjwMJ7WPAWXiUc00O.vMeaAokicJ70Z0dcXHqWfOlK41UPAKUFBm',
    'manager'
  )
on conflict (id) do nothing;

insert into clients (id, owner_id, name, industry, plan, annual_value, health_score)
values
  ('44444444-4444-4444-4444-444444444441', '22222222-2222-2222-2222-222222222222', 'Northstar Labs', 'Biotech', 'Growth', 24000, 84),
  ('44444444-4444-4444-4444-444444444442', '33333333-3333-3333-3333-333333333333', 'Solstice Cloud', 'Cloud Infrastructure', 'Scale', 52000, 71),
  ('44444444-4444-4444-4444-444444444443', '22222222-2222-2222-2222-222222222222', 'VertexIQ', 'Analytics', 'Starter', 12000, 77),
  ('44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'NovaStack', 'Developer Tools', 'Growth', 31000, 88),
  ('44444444-4444-4444-4444-444444444445', '11111111-1111-1111-1111-111111111111', 'BluePeak', 'Fintech', 'Enterprise', 86000, 93),
  ('44444444-4444-4444-4444-444444444446', '33333333-3333-3333-3333-333333333333', 'Quorbit', 'Supply Chain', 'Starter', 16000, 68)
on conflict (id) do nothing;

insert into leads (id, client_id, owner_id, contact_name, email, source, stage, estimated_value, created_at)
values
  ('55555555-5555-5555-5555-555555555551', '44444444-4444-4444-4444-444444444441', '22222222-2222-2222-2222-222222222222', 'Elena Park', 'elena@northstarlabs.com', 'Outbound', 'Qualified', 28000, now() - interval '5 days'),
  ('55555555-5555-5555-5555-555555555552', '44444444-4444-4444-4444-444444444442', '33333333-3333-3333-3333-333333333333', 'Marcus Iyer', 'marcus@solsticecloud.com', 'Referral', 'Contacted', 54000, now() - interval '9 days'),
  ('55555555-5555-5555-5555-555555555553', '44444444-4444-4444-4444-444444444443', '22222222-2222-2222-2222-222222222222', 'Nadia Roy', 'nadia@vertexiq.ai', 'Inbound', 'New', 18000, now() - interval '2 days'),
  ('55555555-5555-5555-5555-555555555554', '44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'Owen Brooks', 'owen@novastack.dev', 'Outbound', 'Qualified', 36000, now() - interval '7 days'),
  ('55555555-5555-5555-5555-555555555555', '44444444-4444-4444-4444-444444444445', '11111111-1111-1111-1111-111111111111', 'Sophie Cole', 'sophie@bluepeak.io', 'Trial', 'Converted', 86000, now() - interval '14 days'),
  ('55555555-5555-5555-5555-555555555556', '44444444-4444-4444-4444-444444444446', '33333333-3333-3333-3333-333333333333', 'Liam Das', 'liam@quorbit.co', 'Website', 'New', 16000, now() - interval '1 day'),
  ('55555555-5555-5555-5555-555555555557', '44444444-4444-4444-4444-444444444441', '22222222-2222-2222-2222-222222222222', 'Theo Marsh', 'theo@northstarlabs.com', 'Conference', 'Contacted', 22000, now() - interval '12 days'),
  ('55555555-5555-5555-5555-555555555558', '44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'Priya Sen', 'priya@novastack.dev', 'Outbound', 'Converted', 31000, now() - interval '20 days')
on conflict (id) do nothing;

insert into tasks (id, client_id, owner_id, title, description, priority, status, due_at, created_at)
values
  ('66666666-6666-6666-6666-666666666661', '44444444-4444-4444-4444-444444444441', '22222222-2222-2222-2222-222222222222', 'Follow up with Northstar Labs', 'Send the revised discovery recap.', 'High', 'Todo', now() + interval '2 hours', now() - interval '1 day'),
  ('66666666-6666-6666-6666-666666666662', '44444444-4444-4444-4444-444444444442', '33333333-3333-3333-3333-333333333333', 'Send proposal to Solstice Cloud', 'Include pricing and implementation plan.', 'High', 'In Progress', now() - interval '1 day', now() - interval '2 days'),
  ('66666666-6666-6666-6666-666666666663', '44444444-4444-4444-4444-444444444443', '22222222-2222-2222-2222-222222222222', 'Book demo with VertexIQ', 'Confirm attendees and use case.', 'Medium', 'Todo', now() + interval '1 day', now() - interval '4 hours'),
  ('66666666-6666-6666-6666-666666666664', '44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'Review expansion notes for NovaStack', 'Prepare renewal expansion context.', 'Low', 'Todo', now() + interval '3 days', now() - interval '8 hours'),
  ('66666666-6666-6666-6666-666666666665', '44444444-4444-4444-4444-444444444446', '33333333-3333-3333-3333-333333333333', 'Qualify inbound request from Quorbit', 'Confirm integration requirements.', 'Medium', 'Todo', now() + interval '4 hours', now() - interval '2 hours'),
  ('66666666-6666-6666-6666-666666666666', '44444444-4444-4444-4444-444444444445', '11111111-1111-1111-1111-111111111111', 'Client kickoff completed', 'Kickoff has been completed.', 'Low', 'Done', now() - interval '10 days', now() - interval '10 days')
on conflict (id) do nothing;

insert into activities (id, lead_id, client_id, task_id, type, title, description, created_at)
values
  ('77777777-7777-7777-7777-777777777771', '55555555-5555-5555-5555-555555555551', '44444444-4444-4444-4444-444444444441', null, 'lead', 'Lead moved to Qualified', 'Northstar Labs completed discovery and is ready for solutioning.', now() - interval '10 minutes'),
  ('77777777-7777-7777-7777-777777777772', null, '44444444-4444-4444-4444-444444444442', '66666666-6666-6666-6666-666666666662', 'task', 'Task updated', 'Rahul is finalizing the proposal for Solstice Cloud.', now() - interval '45 minutes'),
  ('77777777-7777-7777-7777-777777777773', '55555555-5555-5555-5555-555555555555', '44444444-4444-4444-4444-444444444445', null, 'client', 'New client conversion', 'BluePeak signed the annual enterprise plan after the trial cycle.', now() - interval '3 hours'),
  ('77777777-7777-7777-7777-777777777774', '55555555-5555-5555-5555-555555555556', '44444444-4444-4444-4444-444444444446', null, 'lead', 'Lead assigned', 'Quorbit was assigned to Rahul for website inquiry follow-up.', now() - interval '1 day')
on conflict (id) do nothing;
